// Articles are Markdown files in /content/<group>/<slug>.md.
// See CONTRIBUTING.md for the writing → review → publish workflow.
import { isExternalUrl, mapBlockTexts, parseArticle, resolveRelativePath, sortArticles } from './markdown'
import type { Article } from './markdown'

export type { Align, Article, Block, Inline, Section, Status } from './markdown'
export { parseInline, sectionText } from './markdown'

/** GitHub repo that hosts this site, used for "Sửa trên GitHub" links. */
export const REPO_URL = 'https://github.com/VyLuu05/doc-library'

export const groups = [
  {
    id: 'ux' as const,
    short: 'UX',
    name: 'UX Design',
    description: 'Nghiên cứu và thiết kế trải nghiệm người dùng.',
    color: 'sage',
  },
  {
    id: 'po' as const,
    short: 'PO',
    name: 'Product Owner',
    description: 'Kiến thức sản phẩm, discovery và quản lý backlog.',
    color: 'amber',
  },
  {
    id: 'ui' as const,
    short: 'UI',
    name: 'UI Design',
    description: 'Ngôn ngữ thị giác, design system và giao diện.',
    color: 'violet',
  },
]

const files = import.meta.glob(['../../content/*/*.md', '!../../content/_*/**'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>

// Images live next to the articles, e.g. content/ux/images/journey-map.png
const images = import.meta.glob(['../../content/**/*.{png,jpg,jpeg,gif,svg,webp,avif}', '!../../content/_*/**'], {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Inline images keep a short token ("asset:3") in the text; the real URL is looked up at render
// time. Bundled URLs can be data: URIs containing ")" which would break the Markdown syntax.
const assetUrls: string[] = []

function bundledUrl(path: string, src: string) {
  const url = images[resolveRelativePath(path, src)]
  if (!url) console.error(`[content] ${path}: không tìm thấy ảnh "${src}"`)
  return url ?? ''
}

/** Turns an inline image src from the article text into a URL the browser can load. */
export function imageSrc(src: string) {
  const token = src.match(/^asset:(\d+)$/)
  return token ? assetUrls[Number(token[1])] : src
}

function resolveImages(article: Article, path: string) {
  for (const section of article.sections) {
    for (const block of section.blocks) {
      if (block.type === 'image') {
        if (!isExternalUrl(block.src)) block.src = bundledUrl(path, block.src)
        continue
      }
      mapBlockTexts(block, (text) => text.replace(/(!\[[^\]]*\]\()([^)\s]+)(\))/g, (match, open, src, close) => {
        if (isExternalUrl(src)) return match
        assetUrls.push(bundledUrl(path, src))
        return `${open}asset:${assetUrls.length - 1}${close}`
      }))
    }
  }
}

function loadArticles(): Article[] {
  const loaded: Article[] = []
  for (const [path, raw] of Object.entries(files)) {
    if (!raw) continue // unpublished article removed at build time (see vite.config.ts)
    const { article, errors } = parseArticle(raw, path)
    if (!article) {
      console.error(`[content] ${path}\n  - ${errors.join('\n  - ')}`)
      continue
    }
    // Production only shows published articles; dev shows drafts and reviews too.
    if (import.meta.env.PROD && article.status !== 'published') continue
    resolveImages(article, path)
    loaded.push(article)
  }
  return sortArticles(loaded)
}

export const articles: Article[] = loadArticles()

export function getGroup(groupId: string) {
  return groups.find((group) => group.id === groupId)
}

export function getArticle(slug: string | null) {
  return articles.find((article) => article.slug === slug)
}

export function getSectionId(title: string) {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
