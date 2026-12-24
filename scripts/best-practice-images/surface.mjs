// Things that open on top of a page: bottom sheets, popovers and popups.
import { btn, div, h1, icon, lines, problem, small, tag } from './kit.mjs'
import { app, layer, phoneBar } from './nav.mjs'

export const handle = '<i style="width:54px;height:5px;border-radius:3px;background:#aab4bf;align-self:center;flex:none"></i>'
/** Bottom sheet over an app() page. */
export const sheet = (h, { grip = true, radius = 24, scrim = true, style = '' } = {}, ...c) =>
  (scrim ? layer('inset:-82px 0 0;background:rgba(15,23,32,.52);z-index:2') : '') +
  layer(`left:0;right:0;bottom:0;height:${h}px;background:#fff;border-radius:${radius}px ${radius}px 0 0;z-index:3;padding:16px 24px 20px;display:flex;flex-direction:column;gap:10px;${style}`, grip ? handle : '', ...c)
export const onPhone = (...c) => app(phoneBar(), h1('Report'), lines(92, 84, 96, 60), ...c)
export const sheetHead = (t, close = true, cls = '') => div('display:flex;align-items:center;justify-content:space-between;flex:none', `<b style="font-size:24px">${t}</b>`, close ? `<span class="${cls}" style="display:inline-flex;border-radius:6px">${icon('x', 28)}</span>` : '')
export const act = (ic, t, { h = 56, size = 20, color = '#0b0c0e', style = '' } = {}) => div(`display:flex;align-items:center;gap:16px;min-height:${h}px;flex:none;font-size:${size}px;color:${color};${style}`, ic ? icon(ic, Math.min(26, h - 6), color === '#0b0c0e' ? '#4a525a' : color) : '', `<span>${t}</span>`)

/** Popover in the flow, with an arrow that points up. `at` = arrow position from the left. */
export const pv = ({ w = 360, at = 44, style = '', arrow = true } = {}, ...c) => div(`position:relative;width:${w}px;background:#fff;border:1.5px solid #cdd3d9;border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.16);padding:18px 20px;display:flex;flex-direction:column;gap:12px;${style}`,
  arrow ? `<i style="position:absolute;left:${at}px;top:-10px;width:18px;height:18px;background:#fff;border:solid #cdd3d9;border-width:1.5px 0 0 1.5px;transform:rotate(45deg)"></i>` : '', ...c)

/** Popup over a dimmed page. `problem`/`tag` sit under the dialog. */
export const popup = ({ behind = h1('Projects') + lines(92, 84, 96, 60, 88, 94, 70), width = 480, dim = 0.55, note = '', trouble = '', style = '', extra = '' } = {}, ...c) =>
  `<div class="frame browser"><div class="bar"><i></i><i></i><i></i></div><div class="in">${behind}</div><div class="scrim" style="flex-direction:column;gap:18px;background:rgba(15,23,32,${dim})"><div class="dialog" style="position:relative;width:${width}px;${style}">${c.join('')}</div>${note ? tag(note).replace('class="tag"', 'class="tag" style="align-self:center"') : ''}${trouble ? `<div style="background:#fff;border-radius:10px;padding:11px 18px">${problem(trouble)}</div>` : ''}${extra}</div></div>`
export const actions = (...c) => div('display:flex;justify-content:flex-end;gap:12px', ...c)
export const no = (t) => btn(t, 'outline', 'sm')
export const yes = (t, kind = 'primary') => btn(t, kind, 'sm')
export const meta = small
