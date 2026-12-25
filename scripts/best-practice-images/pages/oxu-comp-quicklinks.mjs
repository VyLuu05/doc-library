import { crop, div, h1, icon, keys, problem, small, speech, tag, measure } from '../kit.mjs'
import { gap } from '../data.mjs'
import { app, note } from '../nav.mjs'

// One quicklink: icon above a visible label. gray = on white page, white = on gray page.
const GRAY = '#eef0f3'
const tile = (ic, label, { bg = GRAY, w, h, ring = false, hideIcon = false, style = '', size = 17, ico = 28 } = {}) =>
  `<div class="${ring ? 'ring' : ''}" style="${w ? `width:${w}px;` : 'min-width:0;'}${h ? `height:${h}px;` : ''}background:${bg};border-radius:12px;padding:12px 8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;${style}">${ic ? icon(ic, ico, '#0058c2') : ''}<span style="font-size:${size}px;font-weight:600;line-height:1.25;color:#0b0c0e">${label}</span></div>`
const grid = (cols, gapPx, ...c) => div(`display:grid;grid-template-columns:repeat(${cols},1fr);gap:${gapPx}px;align-items:stretch`, ...c)
const strip = (items, o = {}, gp = 12) => grid(items.length, gp, ...items.map(([i, l]) => tile(i, l, o)))

export default {
  // Labels and icons
  'Giữ nhãn tối đa 15 ký tự.': crop(h1('Shortcuts'), strip([['card', 'Pay invoice'], ['users', 'Team members'], ['chart', 'Reports']], { h: 104 }, 14), gap(2), tag('Longest label: 12 characters')),
  'Luôn kèm icon rõ nghĩa, liên quan.': crop(h1('Shortcuts'), strip([['mail', 'Messages'], ['calendar', 'Calendar'], ['card', 'Billing']], { h: 104 }, 14), gap(2), tag('Each icon matches its label')),
  'Dùng icon không nhãn; nhãn làm hành động rõ ràng và dễ nhớ.': crop(h1('Shortcuts'), strip([['mail', ''], ['calendar', ''], ['card', ''], ['gear', '']], { h: 84 }, 14), gap(2), problem('Which one is billing? I have to guess.')),

  // Layout
  'Dùng 3–5 quicklink mỗi hàng; thêm hàng khi cần nhiều hơn 5 link.': crop(h1('Shortcuts'), strip([['home', 'Home'], ['chart', 'Reports'], ['users', 'Team'], ['card', 'Billing'], ['help', 'Help']], { h: 92, size: 16, ico: 26 }, 10), grid(5, 10, tile('file', 'Files', { h: 92, size: 16, ico: 26 }), tile('gear', 'Settings', { h: 92, size: 16, ico: 26 })), tag('5 per row, then a new row')),
  'Giữ mọi mục cùng chiều cao khi có nhãn xuống hai dòng.': crop(h1('Shortcuts'), strip([['home', 'Home'], ['card', 'Billing and invoices'], ['users', 'Team'], ['help', 'Help']], { size: 17 }, 14), gap(2), tag('Two-line label: all tiles stay equal')),
  'Hiện quá 4 quicklink trên mobile; ưu tiên những link quan trọng nhất.': app(div('height:62px;flex:none;display:flex;align-items:center;padding:14px 24px 0;border-bottom:1.5px solid #e3e6ea;font-weight:700;font-size:22px', 'OXU'), grid(3, 10, ...[['home', 'Home'], ['chart', 'Reports'], ['users', 'Team'], ['card', 'Billing'], ['help', 'Help'], ['gear', 'Settings']].map(([i, l]) => tile(i, l, { h: 84, size: 15, ico: 24 }))), problem('Six links. Where do I start?')),

  // Appearance
  'Chọn style theo nền: gray trên nền trắng, white trên nền xám.': crop(
    div('border:1.5px solid #dbe0e5;border-radius:12px;background:#fff;padding:14px', strip([['home', 'Home'], ['chart', 'Reports'], ['users', 'Team']], { h: 84, bg: GRAY }, 12)), note('Gray style on a white page'),
    div(`background:${GRAY};border-radius:12px;padding:14px`, strip([['home', 'Home'], ['chart', 'Reports'], ['users', 'Team']], { h: 84, bg: '#fff' }, 12)), note('White style on a gray page')),
  'Đổi màu, cỡ chữ hoặc shadow đã được duyệt.': crop(h1('Shortcuts'),
    grid(3, 14, tile('home', 'Home', { bg: '#f59e0b', h: 104 }), tile('chart', 'Reports', { h: 104, size: 28 }), tile('users', 'Team', { h: 104, style: 'box-shadow:0 12px 24px rgba(0,0,0,.45)' })), gap(2), problem('These look unlike the rest of the app.')),

  // Accessibility
  'Mỗi quicklink cần nhãn chữ nhìn thấy được; ẩn icon trang trí khỏi trình đọc màn hình.': crop(h1('Shortcuts'), div('width:150px', tile('card', 'Billing', { h: 100 })), tag('icon: aria-hidden="true"'), speech('Billing, link')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Shortcuts'), gap(4), grid(3, 24, tile('home', 'Home', { h: 92, ring: true }), tile('chart', 'Reports', { h: 92 }), tile('users', 'Team', { h: 92 })), gap(4), keys('Tab', '-Go to the link'), keys('Enter', '-or', 'Space', '-Open it')),
  'Vùng chạm tối thiểu 44 × 44 px.': crop(h1('Shortcuts'), div('display:flex;gap:24px', ...['home', 'chart', 'users'].map((n, k) => div('width:112px', measure('112'), gap(6), tile(n, ['Home', 'Reports', 'Team'][k], { w: 112, h: 88 })))), gap(2), tag('Tile 112 × 88 px (minimum 44 × 44)')),
}
