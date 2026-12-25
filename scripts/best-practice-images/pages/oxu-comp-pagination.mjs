import { code, crop, div, h1, icon, lines, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { layer } from '../nav.mjs'

const S = 34
const cell = (inner, style = '') => `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:${S}px;height:${S}px;border-radius:8px;font-size:18px;font-weight:500;flex:none;${style}">${inner}</span>`
const chev = (dir, { off, ring } = {}) => cell(`<span style="display:inline-flex;${dir === 'prev' ? 'transform:rotate(180deg)' : ''}">${icon('chevron', 20, off ? '#a3abb3' : '#4a525a')}</span>`, `border:1.5px solid ${off ? '#e3e6ea' : '#8a94a0'};${ring ? 'outline:3px solid #006eee;outline-offset:2px;' : ''}`)
const num = (n, { cur, ring } = {}) => cell(n, cur ? 'background:#006eee;color:#fff;font-weight:700;' : `color:#0b0c0e;${ring ? 'outline:3px solid #006eee;outline-offset:2px;' : ''}`)
const dots = () => cell('…', 'color:#4a525a;min-width:24px')
/** items: numbers, '…' or the current page as '*3'. */
const pager = (items, { prev = {}, next = {}, chevrons = true } = {}) =>
  `<div style="display:flex;align-items:center;gap:4px;position:relative">${chevrons ? chev('prev', prev) : ''}${items.map((i) => (i === '…' ? dots() : String(i).startsWith('*') ? num(String(i).slice(1), { cur: true }) : num(i))).join('')}${chevrons ? chev('next', next) : ''}</div>`
const results = [h1('Invoices'), lines(94, 80, 90)]
const ring = (style) => layer(`border:2.5px dashed #7427c4;border-radius:12px;pointer-events:none;${style}`)

const eleven = [1, '…', 4, 5, '*6', 7, 8, 9, 10, '…', 20]
const seven = [1, '…', 5, '*6', 7, '…', 20]

export default {
  // Trang hiện tại
  'Cho thấy rõ người dùng đang ở trang nào.': crop(...results, gap(6), small('Showing 21–30 of 120'), pager([1, 2, '*3', 4, 5, '…', 12]), gap(2), tag('Current page: filled and bold')),

  // Số mục trang
  'Hiện tối đa 7 mục trang trên mobile và 11 trên tablet và desktop, tính cả dấu ba chấm.': crop(h1('Max items'), small('Mobile · 7 items'), pager(seven), gap(6), small('Tablet and desktop · 11 items'), pager(eleven), gap(2), tag('Ellipsis counts as an item')),
  'Hiện nhiều mục trang hơn mức tối đa; hãy dùng dấu ba chấm.': crop(...results, gap(6), pager([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), gap(4), problem('Too many numbers. I can’t tell where I am.')),

  // Điều hướng
  'Hỗ trợ cả chevron lẫn chọn trực tiếp số trang.': crop(...results, gap(6), pager([1, 2, '*3', 4, 5, '…', 12]), gap(4), div('display:flex;flex-direction:column;gap:10px', tag('‹ ›  step one page at a time'), tag('1 2 3 …  jump straight to a page'))),

  // Accessibility
  'Bọc trong phần tử `nav` có nhãn “Pagination”.': crop(h1('Invoices'), lines(92, 80), gap(12), div('position:relative;padding:0', pager([1, 2, '*3', 4, 5, '…', 12]), ring('inset:-9px -9px -9px -9px')), gap(10), code('<nav aria-label="Pagination">'), speech('Pagination, navigation')),
  'Đánh dấu trang hiện tại bằng `aria-current="page"`.': crop(h1('Invoices'), lines(92, 80), gap(6), pager([1, 2, '*3', 4, 5, '…', 12]), gap(6), code('<a aria-current="page">3</a>'), speech('3, current page, link')),
  'Đặt tên truy cập được cho chevron, như “Next page”.': crop(h1('Invoices'), lines(92, 80), gap(6), pager([1, 2, '*3', 4, 5, '…', 12], { next: { ring: true } }), gap(6), code('<a aria-label="Next page">›</a>'), speech('Next page, link')),
}
