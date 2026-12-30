import { between, btn, crop, div, h1, h2, p, problem, row, small, tag } from '../kit.mjs'
import { gap, kpi, grid, orders } from '../data.mjs'
import { layer, note, outline, sidebar, siteBar, web, webSide } from '../nav.mjs'

const sm = (t, kind = 'primary', cls = '') => btn(t, kind, `sm ${cls}`)

// Spacing scale: bar length is proportional to the value.
const bar = (v) => `<i style="display:block;width:${v * 3}px;height:20px;border-radius:4px;background:#006eee;flex:none"></i>`
const scale = (v) => row(div('width:240px', bar(v)), `<b>${v} px</b>`)

// A vertical gap with its size written to the right of the column.
const sp = (h, t) => div(`height:${h}px;flex:none;position:relative`,
  layer('left:calc(100% + 14px);top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:8px', `<i style="display:block;width:3px;height:${h}px;background:#7427c4"></i>`, note(t)))
const lab = (t) => `<b style="font-size:18px;display:block;line-height:25px">${t}</b>`
const input = (t) => `<div class="input" style="border-color:#7d8791">${t}</div>`
const panel = (...c) => div('border:1.5px solid #dbe0e5;border-radius:12px;padding:24px', div('width:62%;position:relative', ...c))
const tile = (t, meta) => div('border:1.5px solid #dbe0e5;border-radius:12px;padding:12px 18px;height:76px', `<b>${t}</b>`, `<div class="small">${meta}</div>`)

const crumbs = small('Home / Billing / Invoices')

export default {
  // Spacing
  'Dùng các giá trị spacing có sẵn (8 / 16 / 24 px, 64 / 80 px).': crop(h2('Padding'), scale(8), scale(16), scale(24), gap(6), h2('Section gap'), scale(64), scale(80), gap(4), tag('Five values. Nothing in between.')),
  'Giữ nhóm lồng bên trong sát hơn nhóm cha.': crop(panel(lab('Billing name'), sp(8, '8 px'), input('Jane Miller'), sp(24, '24 px'), lab('Billing email'), sp(8, '8 px'), input('jane@acme.com')), tag('Inner gap 8 px < outer gap 24 px')),
  'Tự đặt giá trị spacing riêng.': crop(div('width:62%;position:relative', tile('Invoice 1042', 'Acme · $420'), sp(13, '13 px'), tile('Customer', 'Jane Miller'), sp(37, '37 px'), tile('Notes', 'Due May 3'), sp(22, '22 px'), tile('Payment', 'Card ending 4242')), gap(6), problem('Why is every gap different?')),

  // Trang ứng dụng
  'Dùng một hành động chính mỗi trang, đặt ở góc trên phải vùng nội dung.': web(siteBar('Home', 'Billing'), div('position:relative', between(h1('Invoices'), sm('New invoice')), outline('right:-8px;top:2px;width:166px;height:58px')), orders({ n: 3 }), tag('One primary action, top right')),
  'Đặt tiêu đề trang ngay dưới breadcrumbs; thêm mô tả một dòng khi trang cần ngữ cảnh.': web(siteBar('Home', 'Billing'), crumbs, h1('Invoices'), p('Review and send invoices to Acme.'), orders({ n: 2 }), tag('Title right under breadcrumbs')),
  'Ẩn sidebar cấp 2 khi ứng dụng không có section con (biến thể iframe without menu 3).': webSide(sidebar(['#Apps', 'home|Dashboard', 'users|Team', '*chart|Reports'], { width: 190 }), small('Home / Reports'), h1('Reports'), grid('1fr 1fr', kpi('Invoices', '128', '+12%'), kpi('Paid', '$9,420', '+4%')), tag('No level 2 sidebar')),
}
