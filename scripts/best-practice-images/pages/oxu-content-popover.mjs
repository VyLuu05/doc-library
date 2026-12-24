import { avatar, between, btn, code, crop, cursor, div, field, h1, icon, keycap, keys, lines, link, problem, progress, row, small, speech, tag, toggle } from '../kit.mjs'
import { layer, mini, minis, outline, scrollbar, siteBar, web } from '../nav.mjs'
import { gap, ORDERS, st, table } from '../data.mjs'
import { act, handle, pv } from '../surface.mjs'

const title = h1('Report')
const share = (cls = '') => row(btn(`${icon('share', 20)}Share`, 'outline', `sm ${cls}`))
const LIST = [['mail', 'Email'], ['chat', 'Message'], ['file', 'Copy link']]
const acts = (focus = -1, h = 48) => LIST.map(([i, t], k) => act(i, t, { h, style: k === focus ? 'outline:3px solid #006eee;outline-offset:2px;border-radius:6px' : '' }))
const list = (opts = {}, focus) => pv({ w: 260, style: 'gap:4px;padding:12px 18px;', ...opts }, ...acts(focus))
const miniBtn = (ring) => `<span class="${ring ? 'ring' : ''}" style="position:absolute;left:18px;top:20px;border:1.5px solid #cdd3d9;border-radius:7px;padding:5px 12px;font-size:16px;font-weight:600">Share</span>`
const miniPv = (style, ring) => layer(`background:#fff;border:1.5px solid #cdd3d9;border-radius:10px;box-shadow:0 8px 20px rgba(0,0,0,.16);padding:8px 12px;font-size:16px;line-height:34px;${style}`, `<div style="${ring ? 'outline:3px solid #006eee;border-radius:4px' : ''}">Email</div><div>Message</div><div>Copy link</div>`)
const labelled = (t, on) => between(`<span>${t}</span>`, toggle(on))

export default {
  // Content
  'Nội dung ngắn gọn, tập trung.': crop(title, row(btn('Storage', 'outline', 'sm')), pv({ w: 380 }, '<b>42 GB of 100 GB used</b>', progress(42), link('Get more space'))),
  'Hành động chính dễ với tới.': crop(title, row(btn(`${icon('bell', 20)}1 new`, 'outline', 'sm')), pv({ w: 400 }, row(avatar('TB', 48, '#7427c4'), '<div><b>Tom Baker</b><div class="small">wants to join this report</div></div>'), div('position:relative', btn('Accept'), outline('inset:-7px')), btn('Not now', 'outline')), tag('Biggest button, right under the text')),
  'Nhãn control rõ ràng.': crop(title, row(btn(`${icon('gear', 20)}View`, 'outline', 'sm')), pv({ w: 400, style: 'gap:18px;' }, labelled('Show totals', true), labelled('Show comments', false), labelled('Large text', false)), tag('Each switch says what it does')),
  'Nhồi nhiều thông tin.': crop(title, row(avatar('TB', 44, '#7427c4'), '<b>Tom Baker</b>'), pv({ w: 480, at: 14, style: 'font-size:14px;gap:6px;line-height:1.4;' }, '<div>Role: Editor · Team: Sales · Office: Hanoi · Floor: 4 · Desk: 12B · Joined: Apr 2021 · Manager: Jane Miller · Reports: 6 · Phone: 555 0142 · Fax: 555 0143 · Time zone: GMT+7 · Last seen: 9:42 AM · Files: 214 · Comments: 1,082 · Tags: 31 · Birthday: May 3</div>', '<div>Projects: Acme site, Globex app, Initech shop, Hooli search, Umbrella labs, Stark tower, Wayne car, Soylent menu, Oslo chair, Porto lamp</div>', '<div>Skills: Sales, Excel, French, Japanese, Driving, First aid, Photography</div>'), gap(4), problem('I only wanted the phone number.')),
  'Đặt điều hướng hoặc form trong popover. Dùng modal.': crop(title, row(btn('Add customer', 'outline', 'sm')), pv({ w: 440 }, field('Name', 'Acme'), field('Email', 'jane@acme.com'), row(btn('Save', 'primary', 'sm'))), cursor(478, 330), problem('I clicked outside and lost everything.')),
  'Nội dung dài phải cuộn.': crop(title, row(btn('Help', 'outline', 'sm')), pv({ w: 340, style: 'height:240px;' }, div('overflow:hidden;height:200px', '<b>How sharing works</b><div style="height:14px"></div>', lines(90, 82, 94, 76, 88, 92, 70, 86, 94, 60)), scrollbar(4, 14)), problem('So much scrolling in such a tiny box.')),

  // Accessibility
  'Hỗ trợ bàn phím với Tab và Esc.': crop(title, share(), list({}, 0), keys('Tab', '-Next option', 'Esc', '-Close')),
  'Dùng ARIA state như `aria-haspopup` và `aria-expanded`.': crop(title, share(), list({ w: 260 }), code('<button aria-haspopup="menu"', '        aria-expanded="true">'), speech('Share, menu button, expanded')),
  'Quản lý focus khi mở và khi đóng.': crop(title, minis(mini('Open: focus goes in', { h: 260 }, miniBtn(), miniPv('left:18px;top:72px;width:160px', true)), mini('Close: focus goes back', { h: 260 }, miniBtn(true), layer('left:18px;right:24px;top:92px', lines(90, 76, 94, 60)))), tag('Focus is never lost')),
  'Chỉ mở được bằng hover.': crop(title, div('position:relative', share(), cursor(74, 20)), div('opacity:.45', list({ arrow: false, style: 'gap:4px;padding:12px 18px;border-style:dashed;box-shadow:none;' })), row(keycap('Tab', true), keycap('Enter', true), small('Nothing happens')), problem('I use a keyboard. I never see this menu.')),
  'Ẩn trạng thái focus.': crop(title, share(), list(), code(':focus { outline: none }'), problem('I pressed Tab three times. Where am I?')),

  // Visual design
  'Tách popover khỏi nền trang.': web(siteBar('Reports', 'Team'), title, lines(96, 90, 94, 62, 92, 86, 95, 70, 90, 84, 93, 66), layer('left:200px;top:24px', btn(`${icon('share', 20)}Share`, 'outline', 'sm')), layer('left:200px;top:96px', list({ w: 270 })), layer('left:200px;top:300px', tag('Border and shadow'))),
  'Bóng đổ và chuyển cảnh nhẹ.': crop(title, share(), list(), code('box-shadow: 0 8px 24px rgb(0 0 0 / .12)', 'transition: opacity 150ms')),
  'Chỉ rõ về phía nút kích hoạt.': crop(title, div('position:relative', share(), gap(18), list(), outline('left:28px;top:40px;width:50px;height:34px')), tag('The arrow points at Share')),
  'Animation gây mất tập trung.': crop(title, share(), div('position:relative;height:260px', ...[[-24, 0.18, 200, 60], [-13, 0.3, 130, 34], [-5, 0.5, 60, 14]].map(([r, o, x, y]) => layer(`left:${x}px;top:${y}px;transform:rotate(${r}deg);opacity:${o}`, list({ arrow: false }))), layer('left:0;top:0', list())), problem('It spins in every time. I feel dizzy.')),
  'Hoà lẫn vào nền trang.': web(siteBar('Reports', 'Team'), title, lines(96, 90, 94, 62, 92, 86, 95, 70, 90, 84), layer('left:200px;top:24px', btn(`${icon('share', 20)}Share`, 'outline', 'sm')), layer('left:200px;top:96px', list({ w: 270, arrow: false, style: 'gap:4px;padding:12px 18px;border:0;box-shadow:none;' })), gap(18), problem('Is this list part of the page?')),

  // Layout & positioning
  'Đặt popover gần nút kích hoạt.': crop(title, div('position:relative', share(), gap(20), list(), layer('left:140px;top:44px;height:20px;border:solid #7427c4;border-width:2px 0;width:20px;background:rgba(116,39,196,.25)'), layer('left:172px;top:38px', tag('8px')))),
  'Nội dung chính vẫn nhìn thấy được.': web(siteBar('Orders', 'Team'), h1('Orders'), table(['Customer', 'Status', 'Total'], ORDERS.map((r) => [r[0], st(r[2]), r[3]]), { right: [2], style: 'width:340px' }), layer('right:34px;top:20px', btn(`${icon('gear', 20)}View`, 'outline', 'sm')), tag('The table is not covered'), pv({ w: 178, at: 100, style: 'position:absolute;right:34px;top:82px;gap:14px;padding:16px;' }, ...['Date', 'Email', 'Notes'].map((t, i) => between(`<span>${t}</span>`, toggle(i === 0))))),
  'Điều chỉnh layout theo thiết bị.': crop(title, div('display:flex;justify-content:space-between', mini('Desktop: popover', { w: 300, h: 300, style: 'border-radius:14px' }, miniBtn(), miniPv('left:18px;top:66px;width:150px')), mini('Phone: bottom sheet', { w: 190, h: 300, style: 'background:#8b939b' }, layer('left:0;right:0;bottom:0;height:160px;background:#fff;border-radius:14px 14px 0 0;padding:10px 16px;font-size:16px;line-height:36px;display:flex;flex-direction:column', handle, '<span>Email</span><span>Message</span><span>Copy link</span>')))),
  'Để popover tràn ra ngoài màn hình.': web(siteBar('Reports', 'Team'), title, layer('right:20px;top:24px', btn(`${icon('share', 20)}Share`, 'outline', 'sm')), lines(70, 64, 72, 58, 68), `<div data-bleed style="position:absolute;left:470px;top:86px">${list({ w: 270, at: 30 })}</div>`, gap(90), problem('Half of the menu is off my screen.')),
  'Che điều hướng quan trọng.': web(siteBar('Reports', 'Team', 'Billing', 'Help'), gap(150), title, lines(96, 90, 94, 62), layer('left:90px;top:-54px;z-index:5', pv({ w: 330, arrow: false }, '<b>New: shared reports</b>', small('Send a report to anyone with one link.'), link('Learn more'))), problem('It’s sitting on the menu. I need Billing.')),
}
