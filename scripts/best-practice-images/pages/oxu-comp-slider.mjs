import { between, card, code, crop, div, h1, h2, icon, keys, measure, p, phone, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note } from '../nav.mjs'

const BLUE = '#006eee'
const TRACK = '#7d8791'

/** Horizontal slider. `from`/`to` are percentages; from > 0 makes a range slider. */
const thumb = (left, ring) => `<span style="position:absolute;left:calc(${left}% - 14px);top:2px;width:28px;height:28px;border-radius:50%;background:${BLUE};border:3px solid #fff;box-shadow:0 0 0 1.5px ${BLUE}${ring ? ',0 0 0 5px #fff,0 0 0 8px ' + BLUE : ''}"></span>`
const slider = (to, { from = 0, track = TRACK, ring = false, style = '' } = {}) =>
  `<div style="position:relative;height:32px;flex:1;min-width:0;${style}"><span style="position:absolute;left:0;right:0;top:12px;height:8px;border-radius:4px;background:${track}"></span><span style="position:absolute;left:${from}%;width:${to - from}%;top:12px;height:8px;border-radius:4px;background:${BLUE}"></span>${from > 0 ? thumb(from, false) : ''}${thumb(to, ring)}</div>`
/** Vertical range slider. */
const vertical = (from, to) =>
  `<div style="position:relative;width:32px;height:240px;flex:none"><span style="position:absolute;top:0;bottom:0;left:12px;width:8px;border-radius:4px;background:${TRACK}"></span><span style="position:absolute;left:12px;width:8px;bottom:${from}%;height:${to - from}%;border-radius:4px;background:${BLUE}"></span><span style="position:absolute;top:calc(${100 - from}% - 14px);left:2px;width:28px;height:28px;border-radius:50%;background:${BLUE};border:3px solid #fff;box-shadow:0 0 0 1.5px ${BLUE}"></span><span style="position:absolute;top:calc(${100 - to}% - 14px);left:2px;width:28px;height:28px;border-radius:50%;background:${BLUE};border:3px solid #fff;box-shadow:0 0 0 1.5px ${BLUE}"></span></div>`
const val = (t) => `<b style="font-size:22px;min-width:64px;text-align:right">${t}</b>`

export default {
  // Khi nào dùng
  'Chỉ dùng slider chỉ có icon khi biểu tượng đã rõ nghĩa mà không cần nhãn, như âm lượng hoặc độ sáng.': crop(h1('Player'), card(row(icon('volume', 32), slider(60))), gap(4), tag('Volume icon: no label needed')),
  'Dùng slider cho khoảng rất nhỏ hoặc rất lớn, như 1–3 hoặc 1–1000. Hãy dùng dropdown hoặc trường nhập.': crop(h1('Booking'), div('display:flex;flex-direction:column;gap:6px', `<b>Guests</b>`, row(small('1'), slider(50), small('3'))), div('display:flex;flex-direction:column;gap:6px', `<b>Seats</b>`, row(small('1'), slider(64), small('1000'))), gap(2), problem('I can’t land on exactly 640.')),

  // Bố cục
  'Dùng range slider nằm ngang.': crop(h1('Filter'), card(between('<b>Price</b>', `<b>$20 – $80</b>`), slider(80, { from: 20 }), gap(2), between(small('$0'), small('$100'))), gap(4), tag('Range slider, horizontal')),
  'Trên mobile, làm slider toàn chiều rộng để chọn chính xác.': phone(h2('Brightness'), gap(8), div('position:relative', slider(45, { style: 'width:100%' })), measure('Full width'), gap(2), p('Long track, small steps.')),
  'Thêm helper text khi người dùng cần hướng dẫn.': crop(h1('Search'), `<b>Max distance</b>`, row(slider(40), val('20 km')), small('Drag the handle to set how far we search, from 1 to 50 km.')),
  'Dùng range slider dọc; tải nhận thức tăng thêm làm chúng khó dùng hơn.': crop(h1('Filter'), row(vertical(20, 80), small('Price')), problem('Is up cheaper or pricier?')),
  'Đặt slider trên nền Gray 100, vì trùng màu với thanh trượt.': crop(h1('Sound'), `<div style="background:#eceff2;border-radius:12px;padding:30px 24px"><div class="row">${icon('volume', 32, '#434b54')}<div style="position:relative;height:32px;flex:1"><span style="position:absolute;left:0;right:0;top:12px;height:8px;border-radius:4px;background:#eceff2"></span><span style="position:absolute;left:0;width:60%;top:12px;height:8px;border-radius:4px;background:#d9dee3"></span></div></div></div>`, tag('Track blends into Gray 100'), problem('Where does the bar start and end?')),

  // Accessibility
  'Dùng `role="slider"` với giá trị hiện tại, nhỏ nhất và lớn nhất.': crop(h1('Volume'), row(icon('volume', 30), slider(40)), code('<div role="slider"', '  aria-valuenow="40"', '  aria-valuemin="0" aria-valuemax="100">'), speech('Volume, slider, 40')),
  'Phím mũi tên đổi giá trị; Home và End nhảy tới hai đầu.': crop(h1('Volume'), row(icon('volume', 30), slider(40, { ring: true })), gap(6), keys('←', '→', '-Change the value'), keys('Home', 'End', '-Jump to either end')),
  'Hiện giá trị bằng chữ, không chỉ bằng vị trí tay cầm.': crop(h1('Volume'), row(icon('volume', 30), slider(40), val('40%')), gap(4), note('Value shown as text')),
}
