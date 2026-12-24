// npm run images -- --status            list pages that still need illustrations
// npm run images -- <slug> [...slug]    render the PNGs of pages/<slug>.mjs
// npm run images -- <slug> --write      …and add them to the article
// Needs Google Chrome (or CHROME_PATH) and a network connection for the Inter font.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { page } from './kit.mjs'

const root = join(import.meta.dirname, '../..')
const groups = ['ux', 'ui'].map((group) => join(root, 'content', group))
const WIDTH = 719
const HEIGHT = 874
const ITEM = /^- ([✓✗]) (.+?)(?:\s*!\[[^\]]*\]\(([^)\s]+)\))?\s*$/

/** The ✓/✗ items under "## Best practices", with their line numbers. */
function bestPractices(markdown) {
  let inside = false
  return markdown.split('\n').flatMap((line, index) => {
    if (line.startsWith('## ')) inside = line.trim() === '## Best practices'
    const m = inside && line.match(ITEM)
    return m ? [{ index, mark: m[1], text: m[2], image: m[3] }] : []
  })
}

const words = (text) => text.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, ' ').trim().split(' ')

function fileNames(items) {
  const used = new Set()
  return items.map(({ mark, text }) => {
    const all = words(text)
    let count = 6
    let name
    do name = `${mark === '✓' ? 'do' : 'dont'}-${all.slice(0, count++).join('-')}`
    while (used.has(name) && count <= all.length + 1)
    // The same sentence can appear in two sections: number the later ones.
    for (let n = 2, base = name; used.has(name); n++) name = `${base}-${n}`
    used.add(name)
    return `${name}.png`
  })
}

function status() {
  const files = groups.flatMap((dir) => readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => join(dir, f)))
  for (const path of files) {
    const items = bestPractices(readFileSync(path, 'utf8'))
    if (!items.length) continue
    const done = items.filter((i) => i.image).length
    console.log(`${done === items.length ? '✓' : '·'} ${String(done).padStart(2)}/${String(items.length).padEnd(2)} ${basename(path, '.md')}`)
  }
}

async function openChrome() {
  const bin = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
    .find((path) => path && existsSync(path))
  if (!bin) throw new Error('Google Chrome not found. Set CHROME_PATH.')
  const profile = mkdtempSync(join(tmpdir(), 'bp-images-'))
  const chrome = spawn(bin, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'])
  const port = await new Promise((resolve, reject) => {
    chrome.stderr.on('data', (data) => {
      const m = String(data).match(/ws:\/\/[^:]+:(\d+)\//)
      if (m) resolve(m[1])
    })
    chrome.on('exit', () => reject(new Error('Chrome exited early')))
  })
  const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve) => { ws.onopen = resolve })
  let id = 0
  const pending = new Map()
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data)
    const call = pending.get(message.id)
    if (!call) return
    pending.delete(message.id)
    if (message.error) call.reject(new Error(message.error.message))
    else call.resolve(message.result)
  }
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
  await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false })
  const close = async () => {
    const exited = new Promise((resolve) => chrome.once('exit', resolve))
    chrome.kill()
    await exited
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 })
  }
  return { send, close }
}

// Runs in the page: anything cut off or running out of its box, unless marked data-bleed.
const FIND_PROBLEMS = `(async () => {
  for (let i = 0; i < 100 && !document.fonts.size; i++) await new Promise((r) => setTimeout(r, 50))
  await Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(w + ' 20px Inter', 'Nên ếđ')))
  await document.fonts.ready
  const out = []
  if (![...document.fonts].some((f) => f.family.includes('Inter') && f.status === 'loaded')) out.push('font Inter did not load')
  if (document.querySelector('.caption').getBoundingClientRect().bottom > ${HEIGHT}) out.push('caption too long')
  const root = document.querySelector('.stage')
  // A bleed runs past its parent on purpose: pull it back in while measuring the parent.
  const bleeds = [...root.querySelectorAll('[data-bleed]')].map((el) => [el, el.style.cssText])
  for (const [el] of bleeds) getComputedStyle(el).position === 'absolute' ? (el.style.display = 'none') : (el.style.marginRight = '0')
  for (const el of root.querySelectorAll('.in, .btn, .input, .tag, .badge, .card, .dialog, .row, .setting')) {
    if (el.closest('[data-bleed]')) continue
    if (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2)
      out.push('overflow in .' + el.className + ': "' + el.textContent.slice(0, 40) + '" ' + (el.scrollWidth - el.clientWidth) + 'x' + (el.scrollHeight - el.clientHeight))
  }
  for (const [el, css] of bleeds) el.style.cssText = css
  return out
})()`

async function render(slug, chrome, write) {
  const contentDir = groups.find((dir) => existsSync(join(dir, `${slug}.md`)))
  if (!contentDir) throw new Error(`No article named ${slug}`)
  const mdPath = join(contentDir, `${slug}.md`)
  const markdown = readFileSync(mdPath, 'utf8')
  const items = bestPractices(markdown)
  const { default: specs } = await import(`./pages/${slug}.mjs`)
  const problems = []
  for (const text of Object.keys(specs)) if (!items.some((i) => i.text === text)) problems.push(`spec matches no item: ${text}`)
  const folder = slug.replace(/^oxu-[a-z]+-/, '')
  const outDir = join(contentDir, 'images', folder)
  mkdirSync(outDir, { recursive: true })
  const names = fileNames(items)
  const { frameTree } = await chrome.send('Page.getFrameTree')
  const seen = {}
  for (const [i, item] of items.entries()) {
    // An array holds one picture per occurrence of a repeated sentence.
    const nth = seen[item.text] = (seen[item.text] ?? -1) + 1
    const body = [specs[item.text]].flat()[nth]
    if (!body) { problems.push(`no spec for: ${item.text}`); continue }
    const html = page(item.mark === '✓' ? 'do' : 'dont', item.text, body)
    await chrome.send('Page.setDocumentContent', { frameId: frameTree.frame.id, html })
    const { result } = await chrome.send('Runtime.evaluate', { expression: FIND_PROBLEMS, awaitPromise: true, returnByValue: true })
    for (const problem of result.value ?? ['page check failed']) problems.push(`${names[i]}: ${problem}`)
    const { data } = await chrome.send('Page.captureScreenshot', { format: 'png' })
    writeFileSync(join(outDir, names[i]), Buffer.from(data, 'base64'))
  }
  console.log(`${slug}: ${items.length} items, ${problems.length} problem(s)`)
  for (const problem of problems) console.log(`  ✖ ${problem}`)
  if (problems.length) { process.exitCode = 1; return }
  if (write) {
    const out = markdown.split('\n')
    items.forEach((item, i) => {
      const alt = `${item.mark === '✓' ? 'Nên' : 'Không nên'}: ${item.text.replace(/[`[\]]|\*\*/g, '')}` // brackets would end the alt text early
      out[item.index] = `- ${item.mark} ${item.text} ![${alt}](images/${folder}/${names[i]})`
    })
    writeFileSync(mdPath, out.join('\n'))
  }
}

const args = process.argv.slice(2)
const slugs = args.filter((a) => !a.startsWith('--'))
if (args.includes('--status') || !slugs.length) status()
else {
  const chrome = await openChrome()
  try {
    for (const slug of slugs) await render(slug, chrome, args.includes('--write'))
  } finally {
    await chrome.close()
  }
}
