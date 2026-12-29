import { between, code, crop, div, h1, icon, keys, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note } from '../nav.mjs'

const PHOTO = 'linear-gradient(135deg,#cfe3fc,#8fbdf3)'
const photo = (w, h, ic = 'image', size = 56) => div(`width:${w}px;height:${h}px;flex:none;border-radius:12px;background:${PHOTO};display:flex;align-items:center;justify-content:center`, icon(ic, size, '#0b4a94'))
const slide = (w, h, title, meta) => div(`width:${w}px;flex:none;display:flex;flex-direction:column;gap:8px`, photo(w, h), `<b style="font-size:21px">${title}</b>`, small(meta))
const dot = (on) => `<span style="width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center"><i style="width:14px;height:14px;border-radius:50%;background:${on ? '#006eee' : '#66717d'}"></i></span>`
const dots = (active, n = 5) => row(...Array.from({ length: n }, (_, i) => dot(i === active)))
const arrow = (name, cls = '') => `<span class="${cls}" style="display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border:1.5px solid #cdd3d9;border-radius:50%;flex:none;background:#fff">${icon(name, 26)}</span>`
const prev = (cls) => arrow('chevron', cls).replace('<svg ', '<svg style="transform:rotate(180deg)" ')
const controls = (active, { c = '', pc = '', nc = '' } = {}) => between(prev(pc), dots(active), arrow('chevron', nc))
const pauseBtn = `<span style="display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 16px;border:1.5px solid #cdd3d9;border-radius:9px;font-weight:600;font-size:18px;background:#fff"><span style="display:inline-flex;gap:4px"><i style="width:5px;height:16px;background:#0b0c0e;border-radius:2px"></i><i style="width:5px;height:16px;background:#0b0c0e;border-radius:2px"></i></span>Pause</span>`
const tile = () => div('width:58px;height:58px;flex:none;border-radius:8px;background:#b7d3f7;display:flex;align-items:center;justify-content:center', icon('image', 14, '#8fb4e6'))

export default {
  // Kích thước mục
  'Đặt kích thước mục lớn để ảnh và chữ dễ đọc, dễ nhận ra.': crop(h1('Trips'), row(slide(340, 220, 'Lisbon, Portugal', '5 days · from $480'), photo(120, 220, 'image', 40)), dots(0), gap(2), tag('Large item: photo and text are easy to read')),
  'Dùng mục nhỏ tới mức không nhận ra ảnh.': crop(h1('Trips'), div('display:flex;gap:8px', ...Array.from({ length: 7 }, tile)), gap(2), div('display:flex;flex-direction:column;gap:8px', `<div style="height:5px;width:70%;background:#d7dde3;border-radius:3px"></div>`, `<div style="height:5px;width:45%;background:#d7dde3;border-radius:3px"></div>`), gap(6), problem('I can’t tell what these photos show.')),

  // Accessibility
  'Không bao giờ tự chạy khi không có nút tạm dừng nhìn thấy được; tôn trọng tuỳ chọn giảm chuyển động.': crop(h1('Offers'), slide(526, 200, 'Spring sale at Acme', 'Slide changes every 5 seconds'), between(pauseBtn, dots(1)), gap(4), tag('Visible Pause button'), tag('prefers-reduced-motion: reduce → no auto-play')),
  'Control trước, sau và indicator cần tên truy cập được, như “Slide 2 of 5”.': crop(h1('Offers'), photo(526, 130), controls(1), code('aria-label="Previous slide"', 'aria-label="Slide 2 of 5"', 'aria-label="Next slide"'), speech('Slide 2 of 5, selected')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Offers'), photo(526, 150), div('padding:0 6px', controls(1, { nc: 'ring' })), gap(6), keys('Tab', '-Go to the control'), keys('Enter', '-or', 'Space', '-Activate it')),
}
