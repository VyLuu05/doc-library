// Tables, charts, filters and timelines shared by the oxu-data-* pages.
import { badge, div, icon, small } from './kit.mjs'
import { layer } from './nav.mjs'

export const gap = (h) => div(`height:${h}px;flex:none`)
export const st = (t) => badge(t, { Paid: 'ok', Due: 'warn', Late: 'bad' }[t] ?? 'grey').replace('class="badge', 'style="font-size:15px;padding:2px 10px" class="badge')

/** Grid that looks like a table. `right`/`mid` list the column indexes to align; `rowStyle(i)` styles one row. */
export const table = (head, rows, { cols = head.map(() => '1fr').join(' '), size = 17, pad = 11, gapX = 14, right = [], mid = [], zebra, line = true, headStyle = '', rowStyle = () => '', style = '', h = 0, headless } = {}) => {
  const cell = (t, i) => `<div style="min-width:0;white-space:nowrap;${right.includes(i) ? 'text-align:right;justify-content:flex-end;' : mid.includes(i) ? 'text-align:center;justify-content:center;' : ''}">${t}</div>`
  const row = (cells, css) => `<div style="display:grid;grid-template-columns:${cols};gap:0 ${gapX}px;align-items:center;padding:${h ? 0 : pad}px 10px;${h ? `height:${h}px;` : ''}position:relative;${css}">${cells.map(cell).join('')}</div>`
  return div(`font-size:${size}px;${style}`, headless ? '' : row(head, `font-weight:600;font-size:${size - 1}px;color:#434b54;border-bottom:2px solid #cdd3d9;${headStyle}`),
    ...rows.map((r, i) => row(r, `${line ? 'border-bottom:1.5px solid #e3e6ea;' : ''}${zebra && i % 2 === 0 ? 'background:#f1f4f7;' : ''}${rowStyle(i)}`)))
}
export const ORDERS = [['Acme', 'Apr 16, 2027', 'Paid', '$1,240.00'], ['Globex', 'Apr 15, 2027', 'Due', '$96.00'], ['Initech', 'Apr 14, 2027', 'Paid', '$75.50'], ['Umbrella', 'Apr 12, 2027', 'Late', '$2,310.00'], ['Hooli', 'Apr 11, 2027', 'Paid', '$130.00']]
export const HEAD = ['Customer', 'Date', 'Status', 'Total']
/** The orders table; `map(row, i)` changes cells, `n` limits rows. */
export const orders = ({ n = 5, head = HEAD, map = (r) => r, ...opts } = {}) =>
  table(head, ORDERS.slice(0, n).map((r, i) => map([r[0], r[1], st(r[2]), r[3]], i)), { cols: '1.1fr 1.25fr .8fr 1.1fr', right: [3], ...opts })
export const box = (on) => `<span style="width:24px;height:24px;border-radius:6px;flex:none;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;${on ? 'background:#006eee' : 'border:2px solid #8a94a0;background:#fff'}">${on ? icon('check', 17, '#fff') : ''}</span>`
export const select = (t, style = '') => `<div class="input" style="height:46px;font-size:18px;padding:0 14px;justify-content:space-between;gap:10px;${style}"><span>${t}</span>${icon('down', 18)}</div>`
export const toast = (t, action = '') => div('background:#0b0c0e;color:#fff;border-radius:10px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;font-weight:500', `<span>${t}</span>`, action && `<b style="color:#8cc2ff">${action}</b>`)
export const tip = (style, t) => layer(`z-index:6;background:#0b0c0e;color:#fff;border-radius:8px;padding:9px 14px;font-size:17px;font-weight:500;line-height:1.35;${style}`, t)

// Dashboard
export const widget = (title, body, style = '') => div(`border:1.5px solid #dbe0e5;border-radius:12px;padding:14px 16px;background:#fff;position:relative;min-width:0;${style}`, title && `<div style="font-size:16px;font-weight:600;color:#434b54;margin-bottom:6px;display:flex;align-items:center;gap:7px">${title}</div>`, body)
export const kpi = (label, value, delta = '', { note = 'vs March', style = '', size = 27, good = delta[0] === '+' } = {}) => widget(label, `<div style="font-size:${size}px;font-weight:700;line-height:1.2">${value}</div>${delta ? `<div style="font-size:15px;color:#5a626b;margin-top:4px;white-space:nowrap"><b style="color:${good ? '#1d6803' : '#b91c1c'}">${delta[0] === '+' ? '▲' : '▼'} ${delta.slice(1)}</b> ${note}</div>` : ''}`, style)
export const grid = (cols, ...c) => div(`display:grid;grid-template-columns:${cols};gap:14px`, ...c)
export const bars = (values, { h = 110, color = '#006eee', labels = [], bg = '' } = {}) => div(`display:flex;align-items:flex-end;gap:9px;height:${h + (labels.length ? 24 : 0)}px;${bg}`, ...values.map((v, i) => {
  const parts = Array.isArray(v) ? v : [[v, color]]
  return div('flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%', ...parts.map(([p, c], k) => `<div style="height:${Math.round(p * h)}px;background:${c};${k === 0 ? 'border-radius:4px 4px 0 0' : ''}"></div>`), labels.length ? `<div style="text-align:center;font-size:14px;color:#5a626b;height:24px;padding-top:4px">${labels[i]}</div>` : '')
}))
/** lines: [points 0..1, color, dash?] drawn over a light grid. */
export const plot = (lines, { w = 480, h = 130 } = {}) => `<svg style="display:block;width:100%" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" fill="none">${[0.02, 0.35, 0.68, 0.99].map((y) => `<path d="M0 ${y * h}H${w}" stroke="#e3e8ed" stroke-width="1.5"/>`).join('')}${lines.map(([pts, c, dash = '']) => `<path d="M${pts.map((p, i) => `${(i / (pts.length - 1)) * w} ${(1 - p) * (h - 8) + 4}`).join('L')}" stroke="${c}" stroke-width="4" stroke-dasharray="${dash}" stroke-linejoin="round"/>`).join('')}</svg>`
export const legend = (...items) => div('display:flex;gap:18px;font-size:16px', ...items.map(([t, c]) => `<span style="display:flex;align-items:center;gap:7px"><i style="width:14px;height:14px;border-radius:4px;background:${c}"></i>${t}</span>`))
export const num = (n) => `<span style="background:#7427c4;color:#fff;border-radius:50%;width:30px;height:30px;font-size:17px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none">${n}</span>`
export const corner = (n) => layer('right:-8px;top:-12px;z-index:3', num(n))

// Filters. Option: "Label|count" with * = ticked.
export const option = (t, { style = '' } = {}) => {
  const [label, count] = t.replace('*', '').split('|')
  return `<div style="display:flex;align-items:center;gap:10px;height:36px;font-size:17px;white-space:nowrap;${style}">${box(t[0] === '*')}<span style="flex:1">${label}</span>${count ? `<span style="color:#5a626b;font-size:16px">${count}</span>` : ''}</div>`
}
export const group = (title, options, open = true) => div('border-bottom:1.5px solid #e3e6ea;padding:9px 0', `<div style="display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:17px;height:32px">${title}<span style="display:inline-flex;${open ? 'transform:rotate(180deg)' : ''}">${icon('down', 18)}</span></div>`, open ? options.map((o) => (o.startsWith('<') ? o : option(o))).join('') : '')
export const panel = (...c) => div('width:226px;flex:none;background:#f8f9fb;border-right:1.5px solid #e3e6ea;padding:16px 16px;position:relative', '<b style="font-size:20px">Filters</b>', ...c)

// Timeline. Event: [icon, colour, text, time, extra html]
export const event = ([ic, color, text, time, extra = '', frame = ''], last, { size = 40, col, card = '' } = {}) => div('display:flex;gap:14px;position:relative', col === undefined ? '' : `<span style="width:${col}px;flex:none;text-align:right;font-size:16px;color:#5a626b;padding-top:8px;white-space:nowrap">${time}</span>`,
  div(`width:${size}px;flex:none;display:flex;flex-direction:column;align-items:center`, `<span style="width:${size}px;height:${size}px;border-radius:50%;background:${color};display:flex;align-items:center;justify-content:center;flex:none">${ic ? icon(ic, Math.round(size * 0.55), '#fff') : ''}</span>`, last ? '' : '<i style="width:3px;flex:1;min-height:16px;background:#cdd5dc"></i>'),
  div(`flex:1;min-width:0;padding:5px 0 ${last ? 0 : 20}px;font-size:19px;line-height:1.35`, div(card || frame, text, col === undefined && time ? small(time) : '', extra)))
export const timeline = (events, opts) => div('', ...events.map((e, i) => event(e, i === events.length - 1, opts)))
