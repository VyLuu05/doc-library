import { useEffect, useMemo, useRef, useState } from 'react'
import { articles, getArticle, getGroup, getSectionId, groups, imageSrc, parseInline, resolveHref, sectionText } from './lib/content'
import type { Article, Block, Inline } from './lib/content'
import { TopicArt } from './HomeArt'

const RECENT_LIMIT = 5

/** Ba bài mở đầu của ba chủ đề, hiện ở đầu trang chủ. */

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  )
}

function ArrowIcon({ left = false }: { left?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={left ? 'arrow-left' : ''}>
      <path d="M4 10h12M10 4l6 6-6 6" />
    </svg>
  )
}

function LogoMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <path d="M8 6.5h11.5a4.5 4.5 0 0 1 4.5 4.5v14H12a4 4 0 0 1-4-4V6.5Z" />
        <path d="M12 11h7M12 15h7M12 19h4M8 21a4 4 0 0 0 4 4" />
      </svg>
    </span>
  )
}

function SearchDialog({
  onClose,
  onSelect,
}: {
  onClose: () => void
  onSelect: (slug: string) => void
}) {
  const [term, setTerm] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const results = useMemo(() => {
    const query = term.trim().toLocaleLowerCase('vi')
    if (!query) return articles.slice(0, 5)

    return articles.filter((article) => {
      const group = getGroup(article.group)?.name ?? ''
      const text = [
        article.title,
        article.description,
        article.category,
        group,
        ...article.tags,
        ...article.sections.map(sectionText),
      ].join(' ').toLocaleLowerCase('vi')
      return text.includes(query)
    })
  }, [term])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Enter' && results[0]) onSelect(results[0].slug)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, onSelect, results])

  return (
    <div className="search-overlay" onMouseDown={onClose}>
      <section
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Tìm tài liệu"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <label className="search-input">
          <SearchIcon />
          <input
            ref={inputRef}
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Tìm tài liệu, chủ đề..."
            aria-label="Tìm tài liệu"
          />
          <kbd>ESC</kbd>
        </label>
        <div className="search-results">
          <p className="search-caption">{term ? `${results.length} kết quả` : 'GỢI Ý TÀI LIỆU'}</p>
          {results.length ? results.map((article) => (
            <button
              type="button"
              className="search-result"
              key={article.slug}
              onClick={() => onSelect(article.slug)}
            >
              <span className={`group-badge ${article.group}`}>{getGroup(article.group)?.short}</span>
              <span className="search-result-copy">
                <strong>{article.title}</strong>
                <small>{getGroup(article.group)?.name} · {article.category}</small>
              </span>
              <ArrowIcon />
            </button>
          )) : (
            <div className="search-empty">Không tìm thấy tài liệu phù hợp.</div>
          )}
        </div>
        <div className="search-footer">
          <span><kbd>↵</kbd> mở tài liệu đầu tiên</span>
          <span><kbd>ESC</kbd> đóng tìm kiếm</span>
        </div>
      </section>
    </div>
  )
}

function SidebarArticle({
  article,
  active,
  onSelect,
}: {
  article: Article
  active: boolean
  onSelect: (slug: string) => void
}) {
  return (
    <button
      type="button"
      className={`sidebar-article${active ? ' active' : ''}`}
      onClick={() => onSelect(article.slug)}
    >
      <span>{article.title}</span>
    </button>
  )
}

type SidebarEntry =
  | { kind: 'article'; article: Article }
  | { kind: 'series' | 'folder'; title: string; articles: Article[] }

/** Gom các bài liền nhau: cùng `folder` thành một thư mục, trong đó cùng `series` thành một mục cha. */
function toSidebarEntries(list: Article[], insideFolder = false): SidebarEntry[] {
  const entries: SidebarEntry[] = []
  for (const article of list) {
    const last = entries[entries.length - 1]
    const folder = insideFolder ? undefined : article.folder
    if (folder && last?.kind === 'folder' && last.title === folder) last.articles.push(article)
    else if (folder) entries.push({ kind: 'folder', title: folder, articles: [article] })
    else if (article.series && last?.kind === 'series' && last.title === article.series) last.articles.push(article)
    else if (article.series) entries.push({ kind: 'series', title: article.series, articles: [article] })
    else entries.push({ kind: 'article', article })
  }
  return entries
}

function SidebarEntries({
  entries,
  activeSlug,
  onSelect,
}: {
  entries: SidebarEntry[]
  activeSlug?: string
  onSelect: (slug: string) => void
}) {
  return entries.map((entry) =>
    entry.kind === 'article' ? (
      <SidebarArticle
        key={entry.article.slug}
        article={entry.article}
        active={activeSlug === entry.article.slug}
        onSelect={onSelect}
      />
    ) : (
      <SidebarSeries
        key={`${entry.kind}:${entry.title}`}
        title={entry.title}
        items={entry.articles}
        isFolder={entry.kind === 'folder'}
        activeSlug={activeSlug}
        onSelect={onSelect}
      />
    ),
  )
}

function SidebarSeries({
  title,
  items,
  isFolder,
  activeSlug,
  onSelect,
}: {
  title: string
  items: Article[]
  isFolder: boolean
  activeSlug?: string
  onSelect: (slug: string) => void
}) {
  const containsActive = items.some((item) => item.slug === activeSlug)
  const [open, setOpen] = useState(containsActive)
  const [prevContains, setPrevContains] = useState(containsActive)
  if (containsActive !== prevContains) {
    setPrevContains(containsActive)
    if (containsActive) setOpen(true)
  }
  return (
    <div className="sidebar-series">
      <button
        type="button"
        className={`sidebar-series-title${containsActive ? ' has-active' : ''}`}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{title}</span>
        <span className={`chevron${open ? ' expanded' : ''}`} />
      </button>
      {open && (
        <div className="sidebar-series-items">
          <SidebarEntries
            entries={isFolder ? toSidebarEntries(items, true) : items.map((article) => ({ kind: 'article', article }))}
            activeSlug={activeSlug}
            onSelect={onSelect}
          />
        </div>
      )}
    </div>
  )
}

function HomePage({
  onSelectArticle,
  onOpenSearch,
}: {
  onSelectArticle: (slug: string) => void
  onOpenSearch: () => void
}) {
  const recentArticles = [...articles]
    .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso) || b.order - a.order)
    .slice(0, RECENT_LIMIT)

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Mọi kiến thức, <em>ở đúng một nơi.</em></h1>
        <p className="hero-intro">
          {articles.length} tài liệu về UX, Product Owner và UI Design, có hình minh hoạ đi kèm.
        </p>
        <button type="button" className="hero-search" onClick={onOpenSearch}>
          <SearchIcon />
          <span>Tìm tài liệu, chủ đề...</span>
          <kbd>⌘ K</kbd>
        </button>
        <div className="topic-grid">
          {groups.map((group) => {
            // Bấm card là đọc ngay bài đầu tiên của chủ đề, trùng với bài đứng đầu menu trái.
            const slug = articles.find((article) => article.group === group.id)?.slug ?? group.id
            return (
            <a className={`topic-card ${group.id}`} key={group.id} href={docsPath(slug)} data-doc-slug={slug}>
              <TopicArt group={group.id} />
              <span className="topic-title">
                <strong>{group.name}</strong>
                <span>{articles.filter((article) => article.group === group.id).length} tài liệu</span>
              </span>
              <span className="topic-description">{group.description}</span>
            </a>
            )
          })}
        </div>
      </section>

      <div className="section-heading recent-heading">
        <div>
          <p className="overline">ĐỌC VÀ TIẾP TỤC HỌC</p>
          <h2>Tài liệu gần đây</h2>
        </div>
      </div>
      <div className="recent-list">
        {recentArticles.map((article, index) => (
          <button type="button" className="recent-row" key={article.slug} onClick={() => onSelectArticle(article.slug)}>
            <span className={`recent-number ${article.group}`}>0{index + 1}</span>
            <span className="recent-copy">
              <span className="recent-category">{getGroup(article.group)?.name}<i />{article.category}</span>
              <strong>{article.title}</strong>
              <span>{article.description}</span>
            </span>
            <span className="recent-time">{article.readTime}</span>
            <span className="recent-arrow"><ArrowIcon /></span>
          </button>
        ))}
      </div>
    </div>
  )
}

// Trang của một chủ đề (/docs/ux, /docs/po, /docs/ui): mọi bài trong chủ đề, xếp theo nhóm.
function TopicPage({ group, onHome }: { group: (typeof groups)[number]; onHome: () => void }) {
  const list = articles.filter((article) => article.group === group.id)
  const categories = [...new Set(list.map((article) => article.category))]
    .map((title) => ({ title, items: list.filter((article) => article.category === title) }))
  const singles = categories.filter((category) => category.items.length === 1).flatMap((category) => category.items)
  // Product Owner gần như mỗi tuần một bài nên để liền một danh sách. Chủ đề khác gom các nhóm chỉ có một bài lên đầu.
  const sections = list.length < categories.length * 2
    ? [{ title: '', items: list }]
    : [{ title: '', items: singles }, ...categories.filter((category) => category.items.length > 1)].filter((section) => section.items.length)

  return (
    <div className="topic-page">
      <header className="card topic-header">
        <div>
          <div className="breadcrumb">
            <button type="button" onClick={onHome}>Document</button><span>/</span><span>{group.name}</span>
          </div>
          <h1>{group.name}</h1>
          <p className="article-description">{group.description}</p>
          <p className="topic-count">{list.length} tài liệu</p>
        </div>
        <div className={`topic-header-art ${group.id}`}><TopicArt group={group.id} /></div>
      </header>
      {sections.map((section) => (
        <section className="topic-section" key={section.title}>
          {section.title && <h2>{section.title}</h2>}
          <div className="topic-list">
            {section.items.map((article) => (
              <a className="topic-item" key={article.slug} href={docsPath(article.slug)} data-doc-slug={article.slug}>
                <strong>{article.title}</strong>
                <span>{article.description}</span>
                <small>{article.readTime}</small>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const offset = parseFloat(getComputedStyle(document.querySelector('.document-app') ?? document.documentElement).getPropertyValue('--sticky-top')) || 92
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) return setActive(ids[ids.length - 1])
      // The current section is the last one whose heading has scrolled past the sticky top bar.
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset + 24) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids])
  return [active, setActive] as const
}

type TocEntry = { id: string; title: string; level: 2 | 3 }

/** Id of a "### " heading: prefixed with its section so names like "Content" stay unique. */
const subheadingId = (sectionTitle: string, text: string) => `${getSectionId(sectionTitle)}--${getSectionId(text)}`

function tocEntries(sections: Article['sections']): TocEntry[] {
  return sections.flatMap((section) => [
    { id: getSectionId(section.title), title: section.title, level: 2 as const },
    ...section.blocks.flatMap((block) => block.type === 'heading'
      ? [{ id: subheadingId(section.title, block.text), title: block.text, level: 3 as const }]
      : []),
  ])
}

function TableOfContents({ sections }: { sections: Article['sections'] }) {
  const entries = useMemo(() => tocEntries(sections), [sections])
  const ids = useMemo(() => entries.map((entry) => entry.id), [entries])
  const [active, setActive] = useActiveSection(ids)

  const goTo = (id: string) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="card toc" aria-label="Mục lục bài viết">
      <p className="toc-title">Trong trang này</p>
      <ul>
        {entries.map((entry, index) => (
          <li key={ids[index]} className={entry.level === 3 ? 'toc-sub' : undefined}>
            <button
              type="button"
              className={active === ids[index] ? 'active' : undefined}
              aria-current={active === ids[index] ? 'location' : undefined}
              onClick={() => goTo(ids[index])}
            >
              {entry.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ArticlePage({
  article,
  onSelectArticle,
  onHome,
}: {
  article: Article
  onSelectArticle: (slug: string) => void
  onHome: () => void
}) {
  const group = getGroup(article.group)
  const index = articles.findIndex((item) => item.slug === article.slug)
  const previous = articles[index - 1]
  const next = articles[index + 1]

  return (
    <div className="reader-layout">
      <header className="card article-header">
        <div className="breadcrumb">
          <button type="button" onClick={onHome}>Document</button><span>/</span>
          <a href={docsPath(article.group)} data-doc-slug={article.group}>{group?.name}</a><span>/</span>
          {article.folder && <><span>{article.folder}</span><span>/</span></>}
          {article.series && <><span>{article.series}</span><span>/</span></>}
          <span>{article.folder || article.series ? article.title : article.category}</span>
        </div>
        <div className={`article-label ${article.group}`}><span />{group?.name.toUpperCase()}<i />{article.category.toUpperCase()}</div>
        <h1>{article.title}</h1>
        <p className="article-description">{article.description}</p>
        <div className="article-header-footer">
          <div className="article-meta">
            <span>{article.readTime}</span>
            <span className="article-meta-divider" />
            <span>Cập nhật: {article.updatedAt}</span>
            {article.status !== 'published' && (
              <span className={`status-badge ${article.status}`}>
                {article.status === 'draft' ? 'Nháp' : 'Đang review'}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="reader-grid">
        <article className="card article">
          <div className="article-body">
            {article.sections.map((section, sectionIndex) => (
              <section className="content-section" id={getSectionId(section.title)} key={section.title}>
                <h2>{section.title}</h2>
                {groupDoDont(section.blocks).map((block, blockIndex) => (
                  block.type === 'dodont'
                    ? <DoDont block={block} sectionTitle={section.title} key={blockIndex} />
                    : <ContentBlock block={block} sectionTitle={section.title} onSelectArticle={onSelectArticle} key={blockIndex} />
                ))}
                {sectionIndex < article.sections.length - 1 && <hr className="section-divider" />}
              </section>
            ))}
          </div>
          <div className="article-tags">
            <span>CHỦ ĐỀ</span>
            {article.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          <div className="pagination">
            {previous ? (
              <button type="button" className="page-turn" onClick={() => onSelectArticle(previous.slug)}>
                <span><ArrowIcon left /> BÀI TRƯỚC</span><strong>{previous.title}</strong>
              </button>
            ) : <span />}
            {next && (
              <button type="button" className="page-turn next" onClick={() => onSelectArticle(next.slug)}>
                <span>BÀI TIẾP THEO <ArrowIcon /></span><strong>{next.title}</strong>
              </button>
            )}
          </div>
        </article>
        {article.sections.length > 1 && <TableOfContents sections={article.sections} />}
      </div>
    </div>
  )
}

function InlineNodes({ nodes }: { nodes: Inline[] }) {
  return nodes.map((node, index) => {
    switch (node.type) {
      case 'text':
        return node.text
      case 'bold':
        return <strong key={index}><InlineNodes nodes={node.children} /></strong>
      case 'italic':
        return <em key={index}><InlineNodes nodes={node.children} /></em>
      case 'code':
        return <code key={index}>{node.text}</code>
      case 'image':
        return <img className="inline-image" key={index} src={imageSrc(node.src)} alt={node.alt} loading="lazy" />
      case 'link': {
        const docSlug = node.href.match(/^#\/docs\/([^/?#]+)/)?.[1]
        return (
          <a
            key={index}
            href={docSlug ? docsPath(docSlug) : node.href}
            {...(docSlug ? { 'data-doc-slug': docSlug } : {})}
            {...(node.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <InlineNodes nodes={node.children} />
          </a>
        )
      }
    }
  })
}

function RichText({ text }: { text: string }) {
  return <InlineNodes nodes={parseInline(text)} />
}

const DO_MARK = /^✓\s*/
const DONT_MARK = /^✗\s*/

type DoDontBlock = {
  type: 'dodont'
  doTitle: string
  dontTitle: string
  /** Column titles came from ### headings: render them as h3 so the page outline keeps its anchors. */
  titlesAreHeadings: boolean
  /** 'gallery': every item carries an illustration that already shows its label and caption. */
  variant: 'columns' | 'gallery'
  dos: string[]
  donts: string[]
}
type RenderBlock = Block | DoDontBlock

const markKind = (item: string) => (DO_MARK.test(item) ? 'do' : DONT_MARK.test(item) ? 'dont' : null)
const isMarkList = (block: Block | undefined, kind: 'do' | 'dont'): block is Extract<Block, { type: 'list' }> =>
  block?.type === 'list' && !block.ordered && block.items.length > 0 && block.items.every((item) => markKind(item) === kind)
const stripMark = (item: string) => item.replace(DO_MARK, '').replace(DONT_MARK, '')
// "✓ Text ![alt](src)": an item that ends with its own illustration.
const ITEM_IMAGE = /\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/
const itemImage = (item: string) => {
  const match = item.match(ITEM_IMAGE)
  return match ? { alt: match[1], src: match[2] } : null
}

/**
 * Turns ✓/✗ lists into side-by-side Do / Don't columns:
 * - "### Nên …" + all-✓ list followed by "### Không nên …" + all-✗ list → one pair, headings as column titles;
 * - a single list mixing ✓ and ✗ items → split into the two columns;
 * - a list of only ✓ (or only ✗) items → one column.
 */
function groupDoDont(blocks: Block[]): RenderBlock[] {
  const out: RenderBlock[] = []
  for (let i = 0; i < blocks.length; i++) {
    const current = blocks[i]
    // Illustrated ✓/✗ lists always render as a gallery.
    if (current.type === 'list' && !current.ordered && current.items.length > 0
      && current.items.every((item) => markKind(item) && itemImage(item))) {
      out.push({
        type: 'dodont',
        doTitle: 'Nên',
        dontTitle: 'Không nên',
        titlesAreHeadings: false,
        variant: 'gallery',
        dos: current.items.filter((item) => markKind(item) === 'do'),
        donts: current.items.filter((item) => markKind(item) === 'dont'),
      })
      continue
    }
    const [h1, l1, h2, l2] = blocks.slice(i, i + 4)
    // Illustrated lists under their own headings stay as heading + gallery.
    const illustrated = [l1, l2].some((block) => block?.type === 'list' && block.items.every(itemImage))
    if (!illustrated && h1?.type === 'heading' && isMarkList(l1, 'do') && h2?.type === 'heading' && isMarkList(l2, 'dont')) {
      out.push({
        type: 'dodont',
        doTitle: h1.text,
        dontTitle: h2.text,
        titlesAreHeadings: true,
        variant: 'columns',
        dos: l1.items.map(stripMark),
        donts: l2.items.map(stripMark),
      })
      i += 3
      continue
    }
    const block = blocks[i]
    if (block.type === 'list' && !block.ordered) {
      const kinds = block.items.map(markKind)
      // Mixed ✓/✗ → two columns; only ✓ or only ✗ → a single full-width column.
      if (block.items.length > 0 && kinds.every(Boolean)) {
        out.push({
          type: 'dodont',
          doTitle: 'Nên',
          dontTitle: 'Không nên',
          titlesAreHeadings: false,
          variant: 'columns',
          dos: block.items.filter((_, index) => kinds[index] === 'do').map(stripMark),
          donts: block.items.filter((_, index) => kinds[index] === 'dont').map(stripMark),
        })
        continue
      }
    }
    out.push(block)
  }
  return out
}

function DoDont({ block, sectionTitle }: { block: DoDontBlock; sectionTitle: string }) {
  if (block.variant === 'gallery') {
    const column = (kind: 'do' | 'dont', items: string[]) => (
      <ul className={`dodont-gallery ${kind}`} aria-label={kind === 'do' ? 'Nên' : 'Không nên'}>
        {items.map((item, index) => {
          const image = itemImage(item)
          if (!image) return null
          return (
            <li key={index}>
              <img src={imageSrc(image.src)} alt={image.alt} loading="lazy" decoding="async" />
            </li>
          )
        })}
      </ul>
    )
    return (
      <div className="dodont dodont--gallery">
        {block.dos.length > 0 && column('do', block.dos)}
        {block.donts.length > 0 && column('dont', block.donts)}
      </div>
    )
  }
  const column = (kind: 'do' | 'dont', title: string, items: string[]) => {
    const id = block.titlesAreHeadings ? subheadingId(sectionTitle, title) : undefined
    const Title = block.titlesAreHeadings ? 'h3' : 'p'
    return (
      <div className={`dodont-col ${kind}`}>
        <Title className="dodont-title" id={id}>
          <span className="mark" aria-hidden="true">{kind === 'do' ? '✓' : '✗'}</span>
          {title}
        </Title>
        <ul aria-label={title}>
          {items.map((item, index) => <li key={index}><RichText text={item} /></li>)}
        </ul>
      </div>
    )
  }
  return (
    <div className="dodont">
      {block.dos.length > 0 && column('do', block.doTitle, block.dos)}
      {block.donts.length > 0 && column('dont', block.dontTitle, block.donts)}
    </div>
  )
}

/** A list whose every item is just a link to another article renders as cards ("Pattern liên quan"). */
function relatedArticles(items: string[]) {
  const found = items.map((item) => {
    const match = item.trim().match(/^\[[^\]]+\]\(([^)\s]+)\)$/)
    const slug = match && resolveHref(match[1])?.href.match(/^#\/docs\/([^/?#]+)/)?.[1]
    return slug ? getArticle(slug) : undefined
  })
  return found.every(Boolean) ? (found as Article[]) : null
}

function ContentBlock({
  block,
  sectionTitle,
  onSelectArticle,
}: {
  block: Block
  sectionTitle: string
  onSelectArticle: (slug: string) => void
}) {
  switch (block.type) {
    case 'paragraph':
      return <p><RichText text={block.text} /></p>
    case 'heading':
      return <h3 className="content-subheading" id={subheadingId(sectionTitle, block.text)}>{block.text}</h3>
    case 'code':
      return (
        <div className="code-block">
          {block.lang && <span className="code-lang">{block.lang}</span>}
          <pre><code>{block.text}</code></pre>
        </div>
      )
    case 'list': {
      const related = !block.ordered && relatedArticles(block.items)
      if (related) {
        return (
          <div className="related-grid">
            {related.map((item) => (
              <button type="button" className="related-card" key={item.slug} onClick={() => onSelectArticle(item.slug)}>
                {item.series && <span className="related-series">{item.series}</span>}
                <strong>{item.title}</strong>
                <span className="related-description">{item.description}</span>
              </button>
            ))}
          </div>
        )
      }
      const items = block.items.map((item, index) => {
        const mark = DO_MARK.test(item) ? 'do' : DONT_MARK.test(item) ? 'dont' : null
        if (!mark) return <li key={index}><RichText text={item} /></li>
        return (
          <li key={index} className={`mark-item ${mark}`}>
            <span className="mark" aria-hidden="true">{mark === 'do' ? '✓' : '✗'}</span>
            <span><span className="sr-only">{mark === 'do' ? 'Nên: ' : 'Không nên: '}</span><RichText text={item.replace(mark === 'do' ? DO_MARK : DONT_MARK, '')} /></span>
          </li>
        )
      })
      const marked = block.items.some((item) => DO_MARK.test(item) || DONT_MARK.test(item))
      return block.ordered ? <ol>{items}</ol> : <ul className={marked ? 'mark-list' : block.items.every((item) => item.startsWith('☐')) ? 'check-list' : undefined}>{items}</ul>
    }
    case 'callout':
      return <blockquote><span>GHI NHỚ</span><p><RichText text={block.text} /></p></blockquote>
    case 'table':
      return (
        <div className="table-wrap" role="region" aria-label="Bảng" tabIndex={0}>
          <table>
            <thead>
              <tr>
                {block.header.map((cell, index) => (
                  <th key={index} scope="col" style={block.align[index] ? { textAlign: block.align[index] } : undefined}>
                    <RichText text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, index) => (
                    <td key={index} style={block.align[index] ? { textAlign: block.align[index] } : undefined}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'image':
      if (!block.src) return null
      return (
        <figure className="content-figure">
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
  }
}

// Path-based routes: <base>docs and <base>docs/<slug>. BASE_URL is "/" on Vercel
// and "/<repo>/" on GitHub Pages.
const BASE = import.meta.env.BASE_URL
const docsPath = (slug?: string | null) => `${BASE}docs${slug ? `/${slug}` : ''}`

function readSlugFromLocation() {
  // Old links used #/docs/<slug>; move them to the path form.
  const legacy = window.location.hash.match(/^#\/docs(?:\/([^/?]+))?/)
  if (legacy) window.history.replaceState(null, '', docsPath(legacy[1]))
  const rest = window.location.pathname.startsWith(BASE) ? window.location.pathname.slice(BASE.length) : ''
  const match = rest.match(/^docs\/([^/?]+)/)
  const slug = match ? decodeURIComponent(match[1]) : null
  // Renamed or split articles keep their old slug in `aliases`.
  if (slug && !getArticle(slug)) {
    const moved = articles.find((article) => article.aliases.includes(slug))
    if (moved) {
      window.history.replaceState(null, '', docsPath(moved.slug) + window.location.hash)
      return moved.slug
    }
  }
  return slug
}

function navigate(slug: string | null) {
  const path = docsPath(slug)
  if (window.location.pathname !== path) window.history.pushState(null, '', path)
}

export default function App() {
  const [articleSlug, setArticleSlug] = useState(readSlugFromLocation)
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const group = getArticle(readSlugFromLocation())?.group
    return group ? { [group]: true } : { ux: true, po: true, ui: true }
  })
  const [searchOpen, setSearchOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const article = getArticle(articleSlug)
  const topic = article || !articleSlug ? undefined : getGroup(articleSlug)
  const isHome = !article && !topic

  // Sang chủ đề khác thì menu trái chỉ mở chủ đề đó, để bài đang đọc nằm ngay trên đầu menu. Đổi bài trong cùng chủ đề thì giữ nguyên các nhóm đang mở.
  const currentGroup = topic?.id ?? article?.group
  const menuKey = topic ? `topic:${topic.id}` : currentGroup
  const [prevMenuKey, setPrevMenuKey] = useState<string | undefined>(article?.group)
  if (menuKey !== prevMenuKey) {
    setPrevMenuKey(menuKey)
    const sameGroup = !topic && prevMenuKey?.replace('topic:', '') === currentGroup
    if (currentGroup) setExpandedGroups((current) => (sameGroup ? { ...current, [currentGroup]: true } : { [currentGroup]: true }))
  }

  const goHome = () => {
    navigate(null)
    setArticleSlug(null)
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // slug là của một bài, hoặc của một chủ đề (ux, po, ui).
  const selectArticle = (slug: string) => {
    navigate(slug)
    setArticleSlug(slug)
    setSearchOpen(false)
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const onPopState = () => {
      setArticleSlug(readSlugFromLocation())
      setSidebarOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    // In-article links to other articles navigate without a full page load.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest?.('a[data-doc-slug]')
      if (!link) return
      event.preventDefault()
      navigate(link.getAttribute('data-doc-slug'))
      onPopState()
    }
    window.addEventListener('popstate', onPopState)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={`document-app${isHome ? ' home' : ''}`}>
      <header className="topbar">
        <div className="topbar-brand">
          <button
            type="button"
            className="mobile-menu"
            aria-label={sidebarOpen ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
          <button type="button" className="brand-button" onClick={goHome}>
            <LogoMark /><span className="brand-name">Document<span>.</span></span>
          </button>
          <span className="brand-divider" />
          <span className="brand-subtitle">KNOWLEDGE SPACE</span>
        </div>
        <nav className="top-nav" aria-label="Chủ đề tài liệu">
          <button className={isHome ? 'active' : ''} onClick={goHome} type="button">Tất cả</button>
          {groups.map((group) => (
            <button
              type="button"
              className={currentGroup === group.id ? 'active' : ''}
              key={group.id}
              onClick={() => selectArticle(group.id)}
            >
              {group.short}
            </button>
          ))}
        </nav>
        <div className="topbar-actions">
          <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)}>
            <SearchIcon /><span>Tìm tài liệu</span><kbd>⌘ K</kbd>
          </button>
        </div>
      </header>

      <div className="workspace">
        {sidebarOpen && <button className="mobile-scrim" aria-label="Đóng menu" onClick={() => setSidebarOpen(false)} />}
        <aside className={`sidebar card${sidebarOpen ? ' open' : ''}`}>
          <button type="button" className={`sidebar-home${isHome ? ' active' : ''}`} onClick={goHome}>
            <span className="home-icon">⌂</span> Tổng quan
          </button>
          <div className="sidebar-heading">
            <span>THƯ VIỆN</span>
            <button type="button" aria-label="Tìm kiếm tài liệu" onClick={() => setSearchOpen(true)}><SearchIcon /></button>
          </div>
          <nav className="sidebar-nav" aria-label="Điều hướng tài liệu">
            {groups.map((group) => {
              const groupArticles = articles.filter((item) => item.group === group.id)
              const expanded = expandedGroups[group.id]
              return (
                <div className="sidebar-group" key={group.id}>
                  <button
                    className="sidebar-group-title"
                    type="button"
                    aria-expanded={Boolean(expanded)}
                    onClick={() => setExpandedGroups((current) => ({ ...current, [group.id]: !current[group.id] }))}
                  >
                    <span className={`sidebar-group-icon ${group.id}`}>{group.short.slice(0, 1)}</span>
                    <span>{group.name}</span>
                    <span className="sidebar-group-count">{String(groupArticles.length).padStart(2, '0')}</span>
                    <span className={`chevron${expanded ? ' expanded' : ''}`} />
                  </button>
                  {expanded && (
                    <div className="sidebar-items">
                      <SidebarEntries
                        entries={toSidebarEntries(groupArticles)}
                        activeSlug={article?.slug}
                        onSelect={selectArticle}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
          <div className="sidebar-bottom">
            <span className="sidebar-note-icon">✳</span>
            <p><strong>Một ý tưởng hay?</strong><br />Ghi lại trước khi nó vụt mất.</p>
            <span>YOUR SPACE · 2026</span>
          </div>
        </aside>

        <main className="main-content">
          {article ? (
            <ArticlePage key={article.slug} article={article} onSelectArticle={selectArticle} onHome={goHome} />
          ) : topic ? (
            <TopicPage key={topic.id} group={topic} onHome={goHome} />
          ) : (
            <HomePage
              onSelectArticle={selectArticle}
              onOpenSearch={() => setSearchOpen(true)}
            />
          )}
          <footer className="footer">
            <span>Document<span>.</span> — Nơi những điều bạn học được kết nối với nhau.</span>
            <span>MADE FOR YOUR CURIOSITY <i>✳</i></span>
          </footer>
        </main>
      </div>

      {searchOpen && (
        <SearchDialog onClose={() => setSearchOpen(false)} onSelect={selectArticle} />
      )}
    </div>
  )
}
