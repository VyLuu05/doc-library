import { between, crop, div, h1, h2, icon, problem, tag } from '../kit.mjs'

const G1 = 'linear-gradient(90deg,#0168ED,#00A4D5)'
const G1_TILE = 'linear-gradient(135deg,#0168ED,#00A4D5)'

const label = (t) => `<div style="font-size:18px;font-weight:600;text-align:center;margin-top:10px">${t}</div>`
const sp = (h) => `<div style="height:${h}px;flex:none"></div>`

// Gradient 1 on a hero and on a product logo tile.
const hero = div(`height:200px;flex:none;border-radius:14px;background:${G1};padding:30px 30px;display:flex;flex-direction:column;justify-content:center`,
  `<div style="color:#fff;font-size:36px;font-weight:700;line-height:1.2;letter-spacing:-.01em">Meet OXU</div>`)
const logoTile = div('display:flex;align-items:center;gap:20px',
  div(`width:96px;height:96px;border-radius:24px;background:${G1_TILE};display:flex;align-items:center;justify-content:center;color:#fff;font-size:48px;font-weight:700;flex:none`, 'O'),
  div('display:flex;flex-direction:column;gap:6px', '<b style="font-size:22px">OXU</b>', '<div class="small">Product logo tile</div>'))

// Dense data on top of a gradient.
const rows = [['Invoice 1042', 'Acme', '$420.00'], ['Invoice 1041', 'Acme', '$1,180.50'], ['Invoice 1040', 'Jane Miller', '$96.00'], ['Invoice 1039', 'Acme', '$2,310.00'], ['Invoice 1038', 'Jane Miller', '$75.25'], ['Invoice 1037', 'Acme', '$540.00']]
const cell = (t, w, align = 'left') => `<span style="width:${w}px;text-align:${align};flex:none;white-space:nowrap">${t}</span>`
const dataOnGradient = div(`height:372px;flex:none;border-radius:14px;background:${G1};padding:22px 24px;display:flex;flex-direction:column;gap:13px;color:#8fd0f0;font-size:18px;font-weight:500`,
  `<div style="display:flex;font-weight:600;color:#a9c8f5;font-size:17px">${cell('INVOICE', 190)}${cell('CLIENT', 150)}${cell('AMOUNT', 130, 'right')}</div>`,
  ...rows.map(([a, b, c]) => `<div style="display:flex;border-top:1px solid rgba(255,255,255,.3);padding-top:13px">${cell(a, 190)}${cell(b, 150)}${cell(c, 130, 'right')}</div>`))

// Decorative set for illustration, product icon and marketing image.
const col = 'width:158px;flex:none'
const art = (bg, inner) => div(`height:190px;border-radius:14px;background:${bg};position:relative;overflow:hidden`, inner)
const blob = (style) => `<div style="position:absolute;border-radius:50%;${style}"></div>`
const illustration = div(col, art('linear-gradient(160deg,#1b1464,#7427c4 60%,#c0267b)',
  `${blob('width:120px;height:120px;left:-30px;top:-20px;background:rgba(255,255,255,.18)')}${blob('width:90px;height:90px;right:-24px;bottom:-16px;background:rgba(255,138,91,.55)')}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${icon('star', 64, '#fff')}</div>`), label('Illustration'))
const productIcon = div(col, div('height:190px;border-radius:14px;background:#f3f5f8;display:flex;align-items:center;justify-content:center',
  div('width:104px;height:104px;border-radius:26px;background:linear-gradient(135deg,#ff8a5b,#c0267b);display:flex;align-items:center;justify-content:center', icon('rocket', 56, '#fff'))), label('Product icon'))
const marketing = div(col, art('linear-gradient(160deg,#fde2e4,#cfe2fa 70%,#e4d4fa)',
  `${blob('width:110px;height:110px;right:-26px;top:-24px;background:rgba(116,39,196,.22)')}${blob('width:80px;height:80px;left:14px;bottom:-22px;background:rgba(0,110,238,.25)')}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${icon('image', 64, '#3b2a73')}</div>`), label('Marketing image'))

// Decorative gradient behind a text-heavy UI.
const textUi = div('height:372px;flex:none;border-radius:14px;background:linear-gradient(135deg,#ff8a5b,#c0267b 60%,#7427c4);padding:24px;display:flex;flex-direction:column;gap:12px;color:#fff',
  '<div style="font-size:24px;font-weight:600">Terms of service</div>',
  '<div style="font-size:18px;line-height:1.5;font-weight:400">By using OXU you agree to these terms. Acme may update them from time to time, and Jane Miller will be told by email at jane@acme.com before any change takes effect.</div>',
  '<div style="font-size:18px;line-height:1.5;font-weight:400">You can export your data at any time. Billing runs on the first day of each month, and unused seats are not refunded after the period starts.</div>',
  '<div style="font-size:18px;line-height:1.5;font-weight:400">Questions about these terms? Contact support from the Help menu in your account settings.</div>')

export default {
  'Dùng ở vùng hero, điểm nhấn thương hiệu và tile logo sản phẩm.': crop(hero, sp(8), logoTile, sp(6), tag('Gradient 1: #0168ED → #00A4D5')),
  'Dùng phía sau nội dung dày đặc hoặc dữ liệu quan trọng.': crop(dataOnGradient, sp(2), problem('I can’t read the amounts on this blue.')),
  'Chỉ dùng cho minh hoạ, icon sản phẩm và hình ảnh marketing.': crop(between(illustration, productIcon, marketing), sp(6), tag('Decorative set: no text on top')),
  'Dùng phía sau UI có nhiều chữ.': crop(textUi, sp(2), problem('The words melt into the colours.')),
}
