// Pure Markdown → Article parser. No Vite/Node APIs here so it can be shared by
// the app (src/lib/content.ts) and the content checker (scripts/check-content.ts).

export type GroupId = 'ux' | 'po' | 'ui'
export type Status = 'draft' | 'review' | 'published'

export const GROUP_IDS: GroupId[] = ['ux', 'po', 'ui']
export const STATUSES: Status[] = ['draft', 'review', 'published']
const WORDS_PER_MINUTE = 200

export type Inline =
  | { type: 'text'; text: string }
  | { type: 'bold' | 'italic'; children: Inline[] }
  | { type: 'code'; text: string }
  | { type: 'link'; href: string; external: boolean; children: Inline[] }
  | { type: 'image'; src: string; alt: string }

export type Align = 'left' | 'center' | 'right' | null

export type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'callout'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'table'; align: Align[]; header: string[]; rows: string[][] }
  | { type: 'heading'; text: string }
  | { type: 'code'; lang: string; text: string }

export type Section = {
  title: string
  blocks: Block[]
}

export type Article = {
  slug: string
  title: string
  group: GroupId
  category: string
  description: string
  updatedAt: string
  updatedAtIso: string
  readTime: string
  tags: string[]
  status: Status
  order: number
  /** Tên mục cha trong sidebar: các bài cùng series được gom lại (vd: Tuần 5a, 5b). */
  series?: string
  /** Tên thư mục trong sidebar, bọc ngoài các series (vd: Bộ template UX). */
  folder?: string
  /** Slug cũ của bài (đã đổi tên hoặc tách bài): link cũ tự chuyển về bài này. */
  aliases: string[]
  sections: Section[]
}

export type ParseResult = { article?: Article; errors: string[]; warnings: string[] }

type Frontmatter = Record<string, string | string[]>

function unquote(value: string) {
  const trimmed = value.trim()
  if (/^(['"]).*\1$/.test(trimmed)) return trimmed.slice(1, -1)
  return trimmed
}

export function parseFrontmatter(raw: string): { data: Frontmatter; body: string } | null {
  const match = raw.replace(/^﻿/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return null
  const data: Frontmatter = {}
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    const index = line.indexOf(':')
    if (index === -1) continue
    const key = line.slice(0, index).trim()
    let value = line.slice(index + 1).trim()
    if (!/^['"]/.test(value)) value = value.replace(/\s+#.*$/, '') // inline YAML comment
    data[key] = value.startsWith('[') && value.endsWith(']')
      ? value.slice(1, -1).split(',').map(unquote).filter(Boolean)
      : unquote(value)
  }
  return { data, body: match[2] }
}

export function formatVietnameseDate(iso: string) {
  const [year, month, day] = iso.split('-')
  return `${day} Tháng ${Number(month)}, ${year}`
}

// ---------- Inline: **bold**, *italic*, `code`, [text](url), ![alt](src) ----------

const SAFE_HREF = /^(https?:\/\/|mailto:|#|\.{0,2}\/|[\w.-]+\.md(#.*)?$|[\w-]+\.md)/i

/** Turns a Markdown link target into an app URL. Links to another .md file become #/docs/<slug>. */
export function resolveHref(href: string): { href: string; external: boolean } | null {
  const target = href.trim()
  if (!SAFE_HREF.test(target)) return null
  const md = target.match(/(?:^|\/)([a-z0-9-]+)\.md(?:#.*)?$/i)
  if (md && !/^https?:/i.test(target)) return { href: `#/docs/${md[1]}`, external: false }
  return { href: target, external: /^(https?:|mailto:)/i.test(target) }
}

const SAFE_IMAGE_SRC = /^(https?:\/\/|\/|\.{1,2}\/|data:image\/|asset:\d+$|[\w-][\w./-]*$)/i

export function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  let buffer = ''
  const pushText = () => {
    if (buffer) out.push({ type: 'text', text: buffer })
    buffer = ''
  }
  let i = 0
  while (i < text.length) {
    const rest = text.slice(i)
    let m: RegExpMatchArray | null
    if (rest[0] === '\\' && rest.length > 1) {
      buffer += rest[1]
      i += 2
    } else if ((m = rest.match(/^`([^`]+)`/))) {
      pushText()
      out.push({ type: 'code', text: m[1] })
      i += m[0].length
    } else if ((m = rest.match(/^\*\*(.+?)\*\*/)) || (m = rest.match(/^__(.+?)__/))) {
      pushText()
      out.push({ type: 'bold', children: parseInline(m[1]) })
      i += m[0].length
    } else if ((m = rest.match(/^\*(?!\s)(.+?)(?<!\s)\*/)) || (m = rest.match(/^_(?!\s)(.+?)(?<!\s)_(?![\p{L}\d])/u))) {
      pushText()
      out.push({ type: 'italic', children: parseInline(m[1]) })
      i += m[0].length
    } else if ((m = rest.match(/^!\[([^\]]*)\]\(([^)\s]+)\)/))) {
      pushText()
      if (SAFE_IMAGE_SRC.test(m[2])) out.push({ type: 'image', alt: m[1], src: m[2] })
      else buffer += m[1]
      i += m[0].length
    } else if ((m = rest.match(/^\[([^\]]+)\]\(([^)\s]+)\)/))) {
      pushText()
      const resolved = resolveHref(m[2])
      if (resolved) out.push({ type: 'link', ...resolved, children: parseInline(m[1]) })
      else out.push(...parseInline(m[1]))
      i += m[0].length
    } else {
      buffer += rest[0]
      i += 1
    }
  }
  pushText()
  return out
}

export function inlineToText(text: string): string {
  const walk = (nodes: Inline[]): string =>
    nodes.map((n) => (n.type === 'image' ? n.alt : 'children' in n ? walk(n.children) : n.text)).join('')
  return walk(parseInline(text))
}

/** All raw link targets in a piece of inline text (used by the checker). */
export function findLinks(text: string): string[] {
  return [...text.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1])
}

/** All inline images (src, alt) in a piece of inline text (used by the checker and the loader). */
export function findInlineImages(text: string): { src: string; alt: string }[] {
  return [...text.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)].map((m) => ({ alt: m[1], src: m[2] }))
}

/** Every inline-formatted string inside a block (paragraph text, list items, callout, table cells). */
export function blockTexts(block: Block): string[] {
  switch (block.type) {
    case 'list':
      return block.items
    case 'table':
      return [...block.header, ...block.rows.flat()]
    case 'image':
    case 'code':
      return []
    default:
      return [block.text]
  }
}

/** Rewrites every text of a block in place (used to swap relative image paths for bundled URLs). */
export function mapBlockTexts(block: Block, fn: (text: string) => string) {
  switch (block.type) {
    case 'list':
      block.items = block.items.map(fn)
      break
    case 'table':
      block.header = block.header.map(fn)
      block.rows = block.rows.map((row) => row.map(fn))
      break
    case 'image':
    case 'code':
      break
    default:
      block.text = fn(block.text)
  }
}

/** Plain text of a section, for search and read-time. */
export function sectionText(section: Section): string {
  return [section.title, ...section.blocks.map((b) => {
    if (b.type === 'image') return b.caption ?? b.alt
    if (b.type === 'code') return b.text
    return blockTexts(b).map(inlineToText).join(' ')
  })].join(' ')
}

// ---------- Tables ----------

/** Splits "| a | b \\| c |" into ["a", "b \\| c"], ignoring pipes inside `code`. */
function splitRow(line: string): string[] {
  const inner = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  const cells: string[] = []
  let cell = ''
  let inCode = false
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i]
    if (ch === '\\' && inner[i + 1] === '|') {
      cell += '\\|'
      i++
    } else if (ch === '`') {
      inCode = !inCode
      cell += ch
    } else if (ch === '|' && !inCode) {
      cells.push(cell.trim())
      cell = ''
    } else {
      cell += ch
    }
  }
  cells.push(cell.trim())
  return cells
}

const TABLE_SEPARATOR = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/

function parseTable(lines: string[], warnings: string[]): Block | null {
  if (lines.length < 2 || !TABLE_SEPARATOR.test(lines[1])) {
    warnings.push(`Bảng bắt đầu bằng "${lines[0].slice(0, 40)}" thiếu dòng phân cách "| --- | --- |" ở dòng thứ hai, được xem như đoạn văn.`)
    return null
  }
  const header = splitRow(lines[0])
  const align: Align[] = splitRow(lines[1]).map((c) =>
    c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : c.startsWith(':') ? 'left' : null)
  const rows = lines.slice(2).map((line, index) => {
    const cells = splitRow(line)
    if (cells.length !== header.length) {
      warnings.push(`Bảng "${header[0]}…": dòng ${index + 1} có ${cells.length} ô, tiêu đề có ${header.length} ô.`)
    }
    return header.map((_, i) => cells[i] ?? '')
  })
  if (align.length !== header.length) warnings.push(`Bảng "${header[0]}…": dòng phân cách có ${align.length} cột, tiêu đề có ${header.length} cột.`)
  return { type: 'table', header, align: header.map((_, i) => align[i] ?? null), rows }
}

// ---------- Blocks ----------

const IMAGE_LINE = /^!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+"([^"]*)")?\s*\)$/
const LIST_ITEM = /^([-*]|\d+[.)])\s+/

function parseSections(body: string, warnings: string[]): Section[] {
  const sections: Section[] = []
  let current: Section | null = null
  let paragraph: string[] = []
  let callout: string[] = []
  let list: { ordered: boolean; items: string[] } | null = null
  let table: string[] = []
  let code: { lang: string; lines: string[] } | null = null

  const flush = () => {
    if (!current) return
    if (table.length) {
      const block = parseTable(table, warnings)
      if (block) current.blocks.push(block)
      else current.blocks.push({ type: 'paragraph', text: table.join(' ') })
    }
    if (paragraph.length) current.blocks.push({ type: 'paragraph', text: paragraph.join(' ') })
    if (callout.length) current.blocks.push({ type: 'callout', text: callout.join(' ') })
    if (list) current.blocks.push({ type: 'list', ...list })
    paragraph = []
    callout = []
    list = null
    table = []
  }

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim()
    // Fenced code block: ```lang ... ``` (content kept verbatim)
    if (code) {
      if (/^```\s*$/.test(line)) {
        current?.blocks.push({ type: 'code', lang: code.lang, text: code.lines.join('\n') })
        code = null
      } else {
        code.lines.push(rawLine)
      }
      continue
    }
    const fence = line.match(/^```\s*([\w-]*)\s*$/)
    if (fence && current) {
      flush()
      code = { lang: fence[1], lines: [] }
      continue
    }
    if (/^<!--.*-->$/.test(line)) continue // single-line HTML comment: note for writers, not rendered
    const heading = line.match(/^##\s+(.+)$/)
    if (heading) {
      flush()
      current = { title: inlineToText(heading[1].trim()), blocks: [] }
      sections.push(current)
      continue
    }
    const subheading = line.match(/^###\s+(.+)$/)
    if (subheading && current) {
      flush()
      current.blocks.push({ type: 'heading', text: subheading[1].trim() })
      continue
    }
    if (!line) {
      flush()
      continue
    }
    if (!current) {
      warnings.push(`Bỏ qua nội dung nằm trước tiêu đề "## " đầu tiên: "${line.slice(0, 40)}"`)
      continue
    }
    const image = line.match(IMAGE_LINE)
    const item = line.match(LIST_ITEM)
    if (line.startsWith('|')) {
      if (!table.length) flush()
      table.push(line)
      continue
    }
    if (table.length) flush()
    if (image) {
      flush()
      current.blocks.push({ type: 'image', alt: image[1], src: image[2], caption: image[3] || undefined })
    } else if (item) {
      const ordered = /\d/.test(item[1])
      if (paragraph.length || callout.length || (list && list.ordered !== ordered)) flush()
      list ??= { ordered, items: [] }
      list.items.push(line.slice(item[0].length))
    } else if (line.startsWith('>')) {
      if (paragraph.length || list) flush()
      callout.push(line.replace(/^>\s?/, ''))
    } else if (list && /^\s{2,}/.test(rawLine)) {
      // indented continuation of the previous list item
      list.items[list.items.length - 1] += ` ${line}`
    } else {
      if (callout.length || list) flush()
      if (/^#\s+/.test(line) || /^#{4,}\s+/.test(line)) {
        warnings.push(`Chỉ hỗ trợ tiêu đề "## " và "### ". Dòng "${line}" được xem như đoạn văn in đậm.`)
        paragraph.push(`**${line.replace(/^#+\s+/, '')}**`)
      } else {
        paragraph.push(line)
      }
    }
  }
  flush()
  if (code) warnings.push('Khối code mở bằng ``` nhưng chưa đóng.')
  return sections
}

function countWords(sections: Section[]) {
  return sections.map(sectionText).join(' ').split(/\s+/).filter(Boolean).length
}

/** path looks like ".../content/<group>/<slug>.md" */
export function parseArticle(raw: string, path: string): ParseResult {
  const errors: string[] = []
  const warnings: string[] = []
  const parts = path.split('/')
  const slug = parts.at(-1)!.replace(/\.md$/, '')
  const folder = parts.at(-2) as GroupId

  if (!GROUP_IDS.includes(folder)) errors.push(`Thư mục "${folder}" không hợp lệ, phải là ${GROUP_IDS.join(' | ')}.`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`Tên file "${slug}" phải là kebab-case không dấu (vd: user-research.md).`)

  const parsed = parseFrontmatter(raw)
  if (!parsed) return { errors: [...errors, 'Thiếu frontmatter (khối --- ở đầu file).'], warnings }
  const { data, body } = parsed

  const str = (key: string) => (typeof data[key] === 'string' ? (data[key] as string) : '')
  for (const key of ['title', 'category', 'description', 'updatedAt', 'status']) {
    if (!str(key)) errors.push(`Thiếu trường bắt buộc "${key}".`)
  }

  const updatedAtIso = str('updatedAt')
  if (updatedAtIso && !/^\d{4}-\d{2}-\d{2}$/.test(updatedAtIso)) errors.push(`"updatedAt" phải có dạng YYYY-MM-DD, đang là "${updatedAtIso}".`)

  const status = str('status') as Status
  if (status && !STATUSES.includes(status)) errors.push(`"status" phải là ${STATUSES.join(' | ')}, đang là "${status}".`)

  const tags = Array.isArray(data.tags) ? data.tags : str('tags') ? [str('tags')] : []
  if (!tags.length) warnings.push('Chưa có "tags".')

  const description = str('description')
  if (description.length > 200) warnings.push(`"description" dài ${description.length} ký tự, nên dưới 200.`)

  const sections = parseSections(body, warnings)
  if (!sections.length) errors.push('Bài viết cần ít nhất một mục "## Tiêu đề".')
  const seen = new Set<string>()
  for (const section of sections) {
    if (seen.has(section.title)) errors.push(`Trùng tiêu đề mục "${section.title}" (mục lục sẽ bị lỗi).`)
    seen.add(section.title)
    if (!section.blocks.length) warnings.push(`Mục "${section.title}" đang trống.`)
  }

  const readTimeOverride = Number(str('readTime'))
  const minutes = readTimeOverride > 0 ? readTimeOverride : Math.max(1, Math.ceil(countWords(sections) / WORDS_PER_MINUTE))
  const order = Number(str('order'))

  if (errors.length) return { errors, warnings }
  return {
    errors,
    warnings,
    article: {
      slug,
      title: str('title'),
      group: folder,
      category: str('category'),
      description,
      updatedAt: formatVietnameseDate(updatedAtIso),
      updatedAtIso,
      readTime: `${minutes} phút đọc`,
      tags,
      status,
      order: Number.isFinite(order) && str('order') ? order : 999,
      ...(str('series') ? { series: str('series') } : {}),
      ...(str('folder') ? { folder: str('folder') } : {}),
      aliases: Array.isArray(data.aliases) ? data.aliases : str('aliases') ? [str('aliases')] : [],
      sections,
    },
  }
}

export function sortArticles(list: Article[]) {
  return [...list].sort((a, b) =>
    GROUP_IDS.indexOf(a.group) - GROUP_IDS.indexOf(b.group)
    || a.order - b.order
    || a.title.localeCompare(b.title, 'vi'),
  )
}

export const isExternalUrl = (src: string) => /^(https?:)?\/\//i.test(src) || src.startsWith('data:')

/** Resolves an image path relative to the Markdown file, e.g. ("content/ux/a.md", "images/b.png") → "content/ux/images/b.png". */
export function resolveRelativePath(mdPath: string, src: string) {
  const parts = mdPath.split('/').slice(0, -1)
  for (const piece of src.split('/')) {
    if (piece === '..') parts.pop()
    else if (piece && piece !== '.') parts.push(piece)
  }
  return parts.join('/')
}
