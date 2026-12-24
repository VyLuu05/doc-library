// Messages from the product: cookie banners, notices, toasts, the bell. Shared by the oxu-feedback-* pages.
import { avatar, between, btn, center, div, h2, icon, small } from './kit.mjs'
import { layer, siteBar, web } from './nav.mjs'

const TONE = { ok: ['check', '#217403', '#edf9e7', '#b5dda3'], info: ['info', '#0058c2', '#eaf3ff', '#b3d3fb'], warn: ['warning', '#8a5300', '#fff4dc', '#efcf8d'], bad: ['warning', '#b91c1c', '#fdecec', '#f3b8b8'], plain: ['', '#0b0c0e', '#fff', '#cdd3d9'] }
/** One notice: icon, bold title, small text, action and close button. */
export const notice = (kind, title, text = '', { action = '', close = false, mark = true, style = '' } = {}) => {
  const [ic, c, bg, line] = TONE[kind]
  return div(`display:flex;gap:12px;align-items:${text ? 'flex-start' : 'center'};background:${bg};border:1.5px solid ${line};border-radius:11px;padding:14px 16px;${style}`, ic && mark ? icon(ic, 25, c) : '',
    div('flex:1;min-width:0;line-height:1.35', `<b style="font-size:19px;color:${c}">${title}</b>`, text && `<div style="font-size:17px;color:#33393f">${text}</div>`), action && `<b style="font-size:18px;color:#0058c2;white-space:nowrap">${action}</b>`, close ? icon('x', 22, '#5a626b') : '')
}
export const shadow = 'box-shadow:0 10px 28px rgba(0,0,0,.2);'
/** Bell with an unread count. `text` '' gives a bare dot. */
export const bell = (text = '3', color = '#d42222', size = 32) => `<span style="position:relative;display:inline-flex;margin-right:${text?.length > 1 ? 28 : 8}px">${icon('bell', size)}${text === null ? '' : text === '' ? `<i style="position:absolute;right:-3px;top:-2px;width:14px;height:14px;border-radius:50%;background:${color};border:2px solid #fff"></i>` : `<b style="position:absolute;left:55%;top:-9px;min-width:23px;height:23px;border-radius:12px;background:${color};color:#fff;font-size:14px;line-height:23px;text-align:center;padding:0 6px">${text}</b>`}</span>`
/** Who did what, and when. */
export const news = (who, what, when, { unread = true, color = '#7427c4', size = 18 } = {}) => div('display:flex;gap:13px;align-items:flex-start;border-bottom:1.5px solid #e3e6ea;padding-bottom:11px', avatar(who.split(' ').map((w) => w[0]).join(''), 40, color), div(`flex:1;min-width:0;font-size:${size}px;line-height:1.35`, `<b>${who}</b> ${what}`, small(when)), unread ? '<i style="width:11px;height:11px;border-radius:50%;background:#006eee;margin-top:7px;flex:none"></i>' : '')

export const site = (...c) => web(siteBar('Shop', 'About', 'Help'), ...c)
/** Cookie banner fixed to the bottom edge of a site() page. */
export const cookies = (style, ...c) => layer(`left:0;right:0;bottom:0;z-index:3;background:#fff;border-top:2px solid #cdd3d9;box-shadow:0 -8px 24px rgba(0,0,0,.14);padding:18px 26px 20px;display:flex;flex-direction:column;gap:12px;${style}`, ...c)
export const pair = (kind = 'primary', cls = 'sm') => [btn('Accept all', kind, cls), btn('Reject all', kind, cls)]
export const buttons = (...c) => div('display:flex;gap:12px;align-items:center;flex-wrap:wrap', ...c)

export const disc = (ic, { size = 84, color = '#0058c2', bg = '#eaf3ff' } = {}) => `<span style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};display:inline-flex;align-items:center;justify-content:center;flex:none;align-self:center">${icon(ic, Math.round(size * 0.48), color)}</span>`
export const mid = (html) => html.replace('class="btn', 'style="align-self:center" class="btn')
/** Empty state: picture, heading, one line, one action. */
export const empty = (ic, title, text, action = '', look) => center(ic ? disc(ic, look) : '', title && h2(title), text && `<div style="font-size:18px;color:#5a626b;line-height:1.4;text-align:center">${text}</div>`, action && mid(action))
export const topBar = (count, color) => between('<b style="font-size:24px;font-weight:700">OXU</b>', div('display:flex;gap:16px;align-items:center', bell(count, color), avatar('JM', 40)))
