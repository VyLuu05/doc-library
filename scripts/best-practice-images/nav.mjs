// Navigation building blocks shared by the oxu-nav-* pages.
import { avatar, browser, div, esc, h1, icon, lines, phone, problem, tag } from './kit.mjs'

export const layer = (style, ...c) => `<div style="position:absolute;${style}">${c.join('')}</div>`
export const tagAt = (style, t) => layer(`z-index:6;${style}`, tag(t))
/** The user's problem on top of the page, when there is no free space in the flow. */
export const pop = (style, t) => layer(`z-index:6;background:#fff;border-radius:10px;padding:11px 16px;box-shadow:0 6px 20px rgba(0,0,0,.22);${style}`, problem(t))
export const outline = (style) => layer(`border:2.5px dashed #7427c4;border-radius:12px;pointer-events:none;${style}`)
export const spinner = (size = 26, ring = '#dbe0e5', arc = '#006eee') => `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke-width="3"><circle cx="12" cy="12" r="9" stroke="${ring}"/><path d="M12 3a9 9 0 019 9" stroke="${arc}" stroke-linecap="round"/></svg>`
export const scrollbar = (top, height = 26, bar = 0) => layer(`right:5px;top:${bar + 6}px;bottom:6px;width:8px;border-radius:4px;background:#eceff2`, layer(`left:0;right:0;top:${top}%;height:${height}%;border-radius:4px;background:#8e9ba8`))

/** Full-bleed page inside a frame: a bar on top, an optional sidebar, then the content. */
const full = (bar, side, main, pad) => layer('inset:0;display:flex;flex-direction:column', bar,
  div('flex:1;display:flex;min-height:0;position:relative', side, div(`flex:1;min-width:0;position:relative;display:flex;flex-direction:column;gap:18px;padding:${pad}`, ...main)))
export const web = (bar, ...main) => browser(full(bar, '', main, '26px 34px'))
export const webSide = (side, ...main) => browser(full('', side, main, '28px 28px'))
export const app = (bar, ...main) => phone(full(bar, '', main, '22px 24px'))

export const siteBar = (...items) => div('height:62px;flex:none;display:flex;align-items:center;gap:24px;padding:0 24px;border-bottom:1.5px solid #e3e6ea;font-size:18px;font-weight:500;position:relative;background:#fff', '<b style="font-size:22px;font-weight:700">OXU</b>', ...items.map((t) => (t.startsWith('<') ? t : `<span>${t}</span>`)), '<span style="flex:1"></span>', avatar('JM', 38))
export const phoneBar = (left = 'burger', title = 'OXU', right = avatar('JM', 38)) => div('height:82px;flex:none;display:flex;align-items:center;gap:14px;padding:18px 24px 0;border-bottom:1.5px solid #e3e6ea;background:#fff;position:relative', left && icon(left, 30), `<b style="font-size:22px;flex:1">${title}</b>`, right)

/** Menu entries: "#Group", "-" (rule) or "icon|Label" with flags in front: * current, ! focused, > one level deeper. */
export const entries = (items, { h = 46, size = 19, collapsed } = {}) => items.map((t) => {
  if (t.startsWith('<')) return t
  if (t === '-') return '<hr style="margin:8px 0">'
  if (t.startsWith('#')) return `<div style="font-size:15px;font-weight:600;color:#5a626b;padding:12px 12px 3px">${t.slice(1)}</div>`
  const [, flags, rest] = t.match(/^([*!>]*)(.*)$/)
  const [ic, label] = rest.includes('|') ? rest.split('|') : ['', rest]
  const on = flags.includes('*'), depth = (flags.match(/>/g) ?? []).length
  return `<div style="height:${h}px;flex:none;display:flex;align-items:center;gap:12px;border-radius:8px;white-space:nowrap;font-size:${size}px;padding:0 ${collapsed ? 0 : 12}px 0 ${collapsed ? 0 : 12 + depth * 22}px;${collapsed ? 'justify-content:center;' : ''}${on ? 'background:#e8f2ff;color:#0058c2;font-weight:600;' : ''}${flags.includes('!') ? 'outline:3px solid #006eee;outline-offset:1px;' : ''}">${ic ? icon(ic, 23, on ? '#0058c2' : '#4a525a') : ''}${collapsed ? '' : label}</div>`
}).join('')

/** Menu sliding over a phone page. Goes inside the page content of app(). */
export const drawer = (items, { width = 290, head = true, opts, scrim = true, extra = '' } = {}) =>
  `${scrim ? layer('inset:-82px 0 0;background:rgba(15,23,32,.52);z-index:2') : ''}${layer(`left:0;top:-82px;bottom:0;width:${width}px;background:#fff;z-index:3;padding:24px 14px 0;display:flex;flex-direction:column;box-shadow:6px 0 22px rgba(0,0,0,.2)`,
    head ? div('display:flex;align-items:center;gap:14px;padding:4px 12px 14px', icon('x', 28), '<b style="font-size:22px">Menu</b>') : '', entries(items, opts), extra)}`

export const sidebar = (items, { width = 208, opts, collapsed, style = '', extra = '' } = {}) =>
  div(`width:${collapsed ? 74 : width}px;flex:none;background:#f8f9fb;border-right:1.5px solid #e3e6ea;padding:18px ${collapsed ? 13 : 12}px;display:flex;flex-direction:column;gap:2px;position:relative;${style}`,
    `<b style="font-size:21px;font-weight:700;padding:0 ${collapsed ? 0 : 12}px 12px;${collapsed ? 'text-align:center' : ''}">${collapsed ? 'O' : 'OXU'}</b>`, entries(items, { collapsed, h: 42, size: 18, ...opts }), extra)

/** Mega menu panel under siteBar(). cols: [title, ...links]. */
export const mega = (cols, { style = 'left:0;right:0;top:0', gap = 22, size = 18, line = 36, headStyle = '', extra = '' } = {}) =>
  layer(`background:#fff;border:1.5px solid #dbe0e5;border-top:0;border-radius:0 0 12px 12px;box-shadow:0 14px 28px rgba(0,0,0,.14);padding:22px 24px;display:grid;grid-template-columns:repeat(${cols.length},1fr);gap:${gap}px;z-index:4;${style}`,
    ...cols.map(([head, ...links]) => div('min-width:0', `<div style="font-weight:700;font-size:${size - 1}px;margin-bottom:6px;${headStyle}">${head}</div>`, ...links.map((l) => `<div style="height:${line}px;display:flex;align-items:center;font-size:${size}px;color:#3f444a;white-space:nowrap">${l}</div>`))), extra)
export const trigger = (t, open, cls = '') => `<span class="${cls}" style="display:inline-flex;align-items:center;gap:6px;border-radius:6px;padding:6px 8px;white-space:nowrap;${open ? 'color:#0058c2;background:#e8f2ff;font-weight:600' : ''}">${t}<span style="display:inline-flex;${open ? 'transform:rotate(180deg)' : ''}">${icon('down', 16)}</span></span>`

/** Round floating button; `style` places it. */
export const fab = (style = 'right:30px;bottom:28px', { size = 58, name = 'up', bg = '#006eee', color = '#fff', radius = '50%', cls = '', extra = '' } = {}) =>
  `<span class="${cls}" style="position:absolute;z-index:3;${style};width:${size}px;height:${size}px;border-radius:${radius};background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,.22);${extra}">${icon(name, Math.round(size * 0.48), color)}</span>`

/** Small page drawings, to compare two moments side by side. */
export const mini = (label, { w = 240, h = 340, style = '' } = {}, ...c) => div(`width:${w}px;flex:none`,
  div(`height:${h}px;position:relative;border:4px solid #8e9ba8;border-radius:20px;overflow:hidden;background:#fff;${style}`, ...c), `<div style="text-align:center;font-weight:600;font-size:18px;margin-top:10px">${label}</div>`)
export const minis = (...c) => div('display:flex;justify-content:space-between;gap:16px', ...c)
/** Grey text for a mini page, moved up by `offset` to look scrolled. */
export const miniText = (offset = 0, left = 18) => layer(`left:${left}px;right:24px;top:${20 - offset}px`, lines(60, 95, 88, 92, 70), '<div style="height:26px"></div>', lines(45, 92, 96, 80), '<div style="height:26px"></div>', lines(55, 90, 94, 86, 60), '<div style="height:26px"></div>', lines(50, 90, 96, 75, 88, 92, 60))

export const article = (title, ...rest) => [h1(title), lines(96, 90, 94, 62), ...rest]
export const row2 = (t, meta, right = '', style = '') => div(`display:flex;align-items:center;justify-content:space-between;border-bottom:1.5px solid #e3e6ea;padding:0 4px 12px;${style}`, div('', `<b>${t}</b>`, `<div class="small">${meta}</div>`), right)
export const code2 = (t) => `<span style="font-family:ui-monospace,Menlo,monospace">${esc(t)}</span>`
/** Tag centred next to (or under) the thing it describes. */
export const note = (t) => tag(t).replace('class="tag"', 'class="tag" style="align-self:center"')
/** A finger on the screen. */
export const tap = (x, y, size = 58) => layer(`left:${x}px;top:${y}px;width:${size}px;height:${size}px;border-radius:50%;background:rgba(0,110,238,.22);border:2.5px solid rgba(0,110,238,.65);z-index:7`)
