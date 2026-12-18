// Creates a new draft article from the template.
// Usage: npm run new -- <ux|po|ui> "Tiêu đề bài viết" [slug-tuy-chon]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { GROUP_IDS } from '../src/lib/markdown.ts'
import type { GroupId } from '../src/lib/markdown.ts'

const [group, title, customSlug] = process.argv.slice(2)
const root = join(import.meta.dirname, '..')

if (!GROUP_IDS.includes(group as GroupId) || !title) {
  console.log('Cách dùng: npm run new -- <ux|po|ui> "Tiêu đề bài viết" [slug]')
  process.exit(1)
}

const slug = customSlug ?? title
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/đ/g, 'd')
  .replace(/Đ/g, 'D')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const file = join(root, 'content', group, `${slug}.md`)
if (existsSync(file)) {
  console.log(`File đã tồn tại: ${relative(root, file)}`)
  process.exit(1)
}

const today = new Date().toISOString().slice(0, 10)
const template = readFileSync(join(root, 'content', '_templates', 'article.md'), 'utf8')
  .replace('{{title}}', title)
  .replace('{{date}}', today)

mkdirSync(join(root, 'content', group), { recursive: true })
writeFileSync(file, template)
console.log(`✔ Đã tạo ${relative(root, file)} (status: draft)`)
console.log(`  Xem trước: npm run dev → http://localhost:5173/#/docs/${slug}`)
