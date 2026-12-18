// Validates every Markdown article in /content. Run: npm run check
// Exits with code 1 when any article has an error, so CI blocks the merge.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { blockTexts, findInlineImages, findLinks, isExternalUrl, parseArticle, resolveHref, resolveRelativePath } from '../src/lib/markdown.ts'
import type { Article } from '../src/lib/markdown.ts'

const root = join(import.meta.dirname, '..')
const contentDir = join(root, 'content')

function listMarkdown(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    if (name.startsWith('_')) return [] // _templates and other non-article folders
    const full = join(dir, name)
    if (statSync(full).isDirectory()) return listMarkdown(full)
    return name.endsWith('.md') ? [full] : []
  })
}

const files = listMarkdown(contentDir)
const articles: Article[] = []
const paths = new Map<Article, string>()
let errorCount = 0
let warningCount = 0

for (const file of files) {
  const path = relative(root, file).split('\\').join('/')
  const depth = path.split('/').length
  if (depth !== 3) {
    console.log(`✖ ${path}\n    - Bài viết phải nằm đúng dạng content/<ux|po|ui>/<slug>.md`)
    errorCount++
    continue
  }
  const { article, errors, warnings } = parseArticle(readFileSync(file, 'utf8'), path)
  if (errors.length || warnings.length) {
    console.log(`${errors.length ? '✖' : '⚠'} ${path}`)
    for (const e of errors) console.log(`    ✖ ${e}`)
    for (const w of warnings) console.log(`    ⚠ ${w}`)
  }
  errorCount += errors.length
  warningCount += warnings.length
  if (article) {
    articles.push(article)
    paths.set(article, path)
  }
}

const slugs = new Map<string, number>()
for (const a of articles) slugs.set(a.slug, (slugs.get(a.slug) ?? 0) + 1)
for (const [slug, count] of slugs) {
  if (count > 1) {
    console.log(`✖ Slug "${slug}" bị trùng ở ${count} file (URL sẽ xung đột).`)
    errorCount++
  }
}

// Links and images
const known = new Map(articles.map((a) => [a.slug, a]))
for (const article of articles) {
  const path = paths.get(article)!
  const problems: string[] = []
  const warn: string[] = []
  for (const section of article.sections) {
    for (const block of section.blocks) {
      if (block.type === 'image') {
        if (!block.alt) warn.push(`Ảnh "${block.src}" thiếu mô tả alt: ![mô tả](${block.src}).`)
        if (!isExternalUrl(block.src) && !existsSync(join(root, resolveRelativePath(path, block.src)))) {
          problems.push(`Không tìm thấy ảnh "${block.src}" (tính từ thư mục của bài).`)
        }
        continue
      }
      const texts = blockTexts(block)
      for (const image of texts.flatMap(findInlineImages)) {
        if (!image.alt) warn.push(`Ảnh "${image.src}" thiếu mô tả alt: ![mô tả](${image.src}).`)
        if (/^[a-z]+:/i.test(image.src) && !isExternalUrl(image.src)) {
          problems.push(`Ảnh "${image.src}" không hợp lệ. Dùng https://... hoặc đường dẫn tới file ảnh.`)
        } else if (!isExternalUrl(image.src) && !existsSync(join(root, resolveRelativePath(path, image.src)))) {
          problems.push(`Không tìm thấy ảnh "${image.src}" (tính từ thư mục của bài).`)
        }
      }
      for (const href of texts.flatMap(findLinks)) {
        const resolved = resolveHref(href)
        if (!resolved) {
          problems.push(`Link "${href}" không hợp lệ. Dùng https://..., mailto:, #/docs/<slug> hoặc file .md khác.`)
          continue
        }
        const slug = resolved.href.match(/^#\/docs\/([^/?#]+)/)?.[1]
        const target = slug ? known.get(slug) : undefined
        if (slug && !target) problems.push(`Link "${href}" trỏ tới bài "${slug}" không tồn tại.`)
        else if (target && article.status === 'published' && target.status !== 'published') {
          warn.push(`Link "${href}" trỏ tới bài "${slug}" chưa published, trên site sẽ không mở được.`)
        }
      }
    }
  }
  if (problems.length || warn.length) {
    console.log(`${problems.length ? '✖' : '⚠'} ${path}`)
    for (const e of problems) console.log(`    ✖ ${e}`)
    for (const w of warn) console.log(`    ⚠ ${w}`)
  }
  errorCount += problems.length
  warningCount += warn.length
}

const byStatus = (s: string) => articles.filter((a) => a.status === s).length
console.log(
  `\n${files.length} file · ${byStatus('published')} published · ${byStatus('review')} review · ${byStatus('draft')} draft`
  + ` · ${errorCount} lỗi · ${warningCount} cảnh báo`,
)
if (errorCount) process.exit(1)
