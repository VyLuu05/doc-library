import { between, btn, code, crop, div, h1, h2, icon, keys, problem, row, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { siteBar, web } from '../nav.mjs'

const SCENES = {
  mountain: ['#cfe3fc', '<circle cx="78" cy="14" r="7" fill="#fff3b0"/><rect x="-400" y="56" width="900" height="4" fill="#2f6f4e"/><path d="M0 60L30 18l22 30 14-16 34 28z" fill="#2f6f4e"/><path d="M22 30l8-12 8 12z" fill="#fff"/>'],
  lake: ['#f6e3b8', '<circle cx="50" cy="26" r="12" fill="#f59e0b"/><rect x="-400" y="34" width="900" height="26" fill="#2b7fc4"/><path d="M10 44h22M54 50h30" stroke="#cfe3fc" stroke-width="2" stroke-linecap="round"/>'],
  city: ['#d9d2f3', '<rect x="8" y="26" width="18" height="34" fill="#5b4a9e"/><rect x="30" y="12" width="20" height="48" fill="#44357f"/><rect x="54" y="30" width="16" height="30" fill="#5b4a9e"/><rect x="74" y="20" width="18" height="40" fill="#44357f"/>'],
  tent: ['#cfeccf', '<rect x="-400" y="46" width="900" height="14" fill="#3f8f3f"/><path d="M50 14L22 50h56z" fill="#e8590c"/><path d="M50 30l-8 20h16z" fill="#7a2e08"/>'],
  shoes: ['#fde8e8', '<rect x="-400" y="46" width="900" height="14" fill="#8a6a4f"/><path d="M20 41c0-10 6-18 14-18l10 8h22c10 0 14 4 14 10z" fill="#c81e1e"/><rect x="18" y="41" width="68" height="5" rx="2" fill="#fff"/>'],
}
const photo = (scene, w, h, extra = '') => {
  const [bg, art] = SCENES[scene]
  return div(`position:relative;width:${w}px;height:${h}px;flex:none;border-radius:12px;overflow:hidden;background:${bg}`, `<svg width="${w}" height="${h}" viewBox="0 0 100 60" preserveAspectRatio="xMidYMax meet" style="display:block;overflow:visible">${art}</svg>`, extra)
}
const arrow = (name, cls = '') => `<span class="${cls}" style="display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border:2px solid #66717d;border-radius:50%;flex:none;background:#fff">${icon(name, 26)}</span>`
const prev = (cls) => arrow('chevron', cls).replace('<svg ', '<svg style="transform:rotate(180deg)" ')
const dot = (on) => `<span style="width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center"><i style="width:14px;height:14px;border-radius:50%;background:${on ? '#006eee' : '#66717d'}"></i></span>`
const dots = (active, n) => row(...Array.from({ length: n }, (_, i) => dot(i === active)))
const controls = (active, n, { pc = '', nc = '' } = {}) => between(prev(pc), dots(active, n), arrow('chevron', nc))

export default {
  // Ảnh
  'Dùng ảnh khác nhau cho mỗi slide.': crop(h1('Trail pack'), photo('mountain', 526, 170), row(...['mountain', 'lake', 'tent'].map((s) => photo(s, 166, 90))), controls(0, 3), tag('3 slides, 3 different photos')),
  'Dùng 4–10 ảnh; càng ít slide càng dễ dùng.': crop(h1('Trail pack'), photo('lake', 526, 190), controls(1, 6), tag('6 slides: enough to browse, short to finish')),
  'Lặp lại cùng một ảnh.': crop(h1('Trail pack'), photo('mountain', 526, 170), row(...[0, 1, 2].map(() => photo('mountain', 166, 90))), controls(0, 3), gap(4), problem('I clicked Next and saw the same photo.')),

  // Vị trí và nội dung
  'Dùng slider làm thành phần hero.': web(siteBar('Shop', 'Support'), photo('mountain', 540, 190), div('display:flex;justify-content:center', dots(0, 5)), gap(4), problem('A slider is the first thing I see. What is this page for?')),
  'Thêm chữ hoặc CTA vào slider.': crop(h1('Trail pack'), photo('tent', 526, 240, `<div style="position:absolute;left:18px;bottom:16px;right:18px;display:flex;flex-direction:column;gap:10px;align-items:flex-start"><div style="background:#fff;border-radius:8px;padding:6px 12px;font-weight:700;font-size:24px">Summer sale at Acme</div>${btn('Shop now', 'primary', 'sm')}</div>`), controls(0, 4), gap(4), problem('The Shop now button slides away when I press Next.')),

  // Accessibility
  'Mỗi ảnh cần alt text.': crop(h1('Trail pack'), photo('shoes', 526, 170), code('<img alt="Red trail shoes on a wooden table">'), speech('Red trail shoes on a wooden table, image')),
  'Nút trước và sau cần tên truy cập được.': crop(h1('Trail pack'), photo('lake', 526, 120), controls(1, 4), code('aria-label="Previous image"', 'aria-label="Next image"'), speech('Next image, button')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Trail pack'), photo('city', 526, 150), div('padding:0 8px', controls(1, 4, { nc: 'ring' })), gap(6), keys('Tab', '-Go to Next image'), keys('Enter', '-or', 'Space', '-Show the next photo')),
}
