// Multi-step flows: step bars, choices, order summaries. Shared by the oxu-workflow-* pages.
import { avatar, badge, between, btn, div, icon, small } from './kit.mjs'

const dot = (i, cur, size = 34) => `<span style="width:${size}px;height:${size}px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;${i < cur ? 'background:#217403;color:#fff' : i === cur ? 'background:#006eee;color:#fff' : 'border:2px solid #aab4bf;color:#5a626b'}">${i < cur ? icon('check', 19, '#fff') : i + 1}</span>`
/** Numbered steps joined by a line. `cur` is the index of the current step. */
export const steps = (names, cur) => div('display:flex;align-items:flex-start', ...names.map((n, i) => div('flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;position:relative',
  i ? `<i style="position:absolute;left:calc(-50% + 22px);right:calc(50% + 22px);top:16px;height:3px;background:${i <= cur ? '#217403' : '#cdd5dc'}"></i>` : '', dot(i, cur), `<span style="font-size:16px;font-weight:${i === cur ? 700 : 500};color:${i === cur ? '#0b0c0e' : '#5a626b'};white-space:nowrap">${n}</span>`)))
export const segs = (n, done, { h = 8, color = '#006eee' } = {}) => div('display:flex;gap:8px', ...Array.from({ length: n }, (_, i) => `<i style="flex:1;height:${h}px;border-radius:4px;background:${i < done ? color : '#dbe0e5'}"></i>`))
export const radio = (on) => `<span style="width:24px;height:24px;border-radius:50%;flex:none;border:${on ? '7px solid #006eee' : '2px solid #8a94a0'}"></span>`
/** Radio card with an optional description. */
export const choice = (title, desc = '', on = false, style = '') => div(`display:flex;gap:14px;align-items:${desc ? 'flex-start' : 'center'};border:${on ? '2.5px solid #006eee;background:#f3f8ff' : '1.5px solid #cdd3d9'};border-radius:11px;padding:13px 16px;${style}`, radio(on), div('min-width:0', `<b style="font-size:19px;line-height:24px;display:block">${title}</b>`, desc && small(desc)))
/** Money lines; the last one is the total. */
export const bill = (rows, total, style = '') => div(`display:flex;flex-direction:column;gap:9px;font-size:18px;${style}`, ...rows.map(([a, b, css = '']) => `<div style="display:flex;justify-content:space-between;gap:12px;${css}"><span>${a}</span><span>${b}</span></div>`), total ? `<div style="display:flex;justify-content:space-between;border-top:2px solid #cdd3d9;padding-top:11px;font-weight:700;font-size:21px"><span>Total</span><span>${total}</span></div>` : '')
export const backNext = (back = 'Back', next = 'Continue') => between(btn(back, 'outline'), btn(next))
export const person = (initials, name, meta, right = '', color = '#7427c4') => div('display:flex;align-items:center;gap:13px;border-bottom:1.5px solid #e3e6ea;padding-bottom:12px', avatar(initials, 44, color), div('flex:1;min-width:0', `<b style="white-space:nowrap">${name}</b>`, small(meta)), right)
export const state = (t) => badge(t, { Active: 'ok', Pending: 'warn', Expired: 'bad', Approved: 'ok', Waiting: 'warn', Rejected: 'bad' }[t] ?? 'grey')
