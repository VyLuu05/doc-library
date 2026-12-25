import { btn, between, crop, div, field, h1, h2, icon, keycap, keys, lines, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap, num } from '../data.mjs'
import { segs } from '../flow.mjs'
import { layer, mini, minis, note } from '../nav.mjs'
import { actions, no, yes } from '../surface.mjs'

const BAR = '<div class="bar"><i></i><i></i><i></i></div>'
const page = h1('Orders') + lines(92, 84, 96, 60, 88, 94, 70)
const closeBtn = (cls = '') => `<span class="${cls}" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:1.5px solid #cdd3d9;border-radius:9px;flex:none">${icon('x', 24)}</span>`
const head = (t, cls = '', extra = '') => between(h2(t), div('display:flex;align-items:center;gap:10px', extra, closeBtn(cls)))
const foot = (...c) => div(`margin-top:auto;border-top:1.5px solid #e3e6ea;flex:none;${c[0].startsWith('padding') ? c.shift() : 'padding-top:14px'}`, ...c)
const at = (style, n) => layer(style, num(n))
/** Step number sitting above a control, centred, clear of its text. */
const above = (n, ...c) => div('position:relative;display:inline-flex', ...c, layer('left:50%;margin-left:-15px;top:-40px', num(n)))
const panel = (style, ...c) => layer(`top:44px;bottom:0;background:#fff;box-shadow:-8px 0 28px rgba(0,0,0,.25);padding:20px 22px;display:flex;flex-direction:column;gap:14px;z-index:3;${style}`, ...c)
const dim = layer('inset:0;background:rgba(15,23,32,.55);z-index:2')
/** Browser page dimmed, with one drawer sliding in from the right. */
const drawer = ({ w = 340, behind = page } = {}, ...c) =>
  `<div class="frame browser">${BAR}<div class="in">${behind}</div>${dim}${panel(`right:0;width:${w}px`, ...c)}</div>`
const sm = (t, kind = 'primary', cls = '') => btn(t, kind, `sm ${cls}`)

export default {
  // Hành vi
  'Chỉ mở một drawer mỗi lúc.': drawer({}, head('Order 1042'), small('Acme · $420 · Due May 3'), lines(90, 76, 84), tag('One drawer over the page'), foot(actions(no('Close')))),
  'Đóng drawer bằng Esc và nút đóng.': drawer({}, head('Order 1042', 'ring'), small('Acme · $420 · Due May 3'), lines(90, 76, 84), gap(4), keys('Esc', '-or', icon('x', 22), '-the close button')),
  'Mở drawer từ một drawer khác.': `<div class="frame browser">${BAR}<div class="in">${page}</div>${dim}${panel('right:150px;width:300px;z-index:3', h2('Order'), lines(90, 76))}${panel('right:0;width:300px;z-index:4;box-shadow:-10px 0 30px rgba(0,0,0,.35)', head('Refund'), small('Refund $420 to Acme?'), gap(4), problem('Which panel am I in? How do I go back?'), foot(actions(no('Cancel'), yes('Refund'))))}</div>`,

  // Bố cục
  'Đặt hành động chính ở footer, canh phải.': drawer({}, head('Edit customer'), field('Name', 'Jane Miller'), field('Email', 'jane@acme.com'), note('Primary action: footer, right'), foot(actions(no('Cancel'), yes('Save')))),
  'Đưa luồng dài nhiều bước vào drawer.': drawer({ w: 360 }, head('Set up workspace'), small('Step 2 of 5'), segs(5, 2), field('Workspace name', 'Acme'), problem('This is a whole page, not a side panel.'), foot(actions(no('Back'), yes('Next')))),

  // Accessibility
  'Dùng role dialog với tên truy cập được lấy từ tiêu đề drawer.': drawer({}, head('Edit customer'), tag('role="dialog"'), tag('aria-labelledby → title'), field('Name', 'Jane Miller'), speech('Edit customer, dialog')),
  'Chuyển focus vào drawer khi mở và trả về trigger khi đóng.': crop(minis(
    mini('Open: focus goes in', { w: 250, h: 330 },
      layer('left:16px;top:18px;right:16px', btn('Edit', 'primary', 'sm'), div('height:14px'), lines(90, 70, 80)),
      layer('inset:0;background:rgba(15,23,32,.55)'),
      layer('right:0;top:0;bottom:0;width:158px;background:#fff;padding:18px 16px;display:flex;flex-direction:column;gap:12px', '<b class="ring" style="display:inline-block;align-self:flex-start;margin:4px 0 0 4px;padding:2px 6px">Details</b>', lines(90, 70, 80))),
    mini('Close: focus returns', { w: 250, h: 330 },
      layer('left:16px;top:18px;right:16px', btn('Edit', 'primary', 'sm ring'), div('height:14px'), lines(90, 70, 80)))),
    gap(6), tag('Focus on the title, then back on Edit')),
  'Giữ focus bàn phím bên trong drawer khi đang mở.': drawer({}, div('position:relative', between(h2('Edit customer'), closeBtn()), at('right:54px;top:7px', 1)), div('position:relative', field('Name', 'Jane Miller'), at('right:0;top:-6px', 2)), gap(2), keys('Tab', '-after 4 goes back to 1'),
    foot('padding-top:48px', actions(above(3, sm('Cancel', 'outline')), above(4, sm('Save'))))),
  'Esc đóng drawer (sau khi kiểm tra thay đổi chưa lưu).': `<div class="frame browser">${BAR}<div class="in">${page}</div>${dim}${panel('right:0;width:340px', head('Edit customer'), field('Name', 'Jane Miller'), field('Email', 'jane@acme.com'))}${layer('left:40px;top:340px;width:400px;z-index:5;background:#fff;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:14px;box-shadow:0 16px 40px rgba(0,0,0,.4)', row(keycap('Esc'), small('pressed with 2 unsaved edits')), h2('Discard changes?'), actions(no('Keep editing'), yes('Discard changes', 'red')))}</div>`,
}
