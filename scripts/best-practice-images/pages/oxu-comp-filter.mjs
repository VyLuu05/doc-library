import { between, chip, code, crop, div, h1, icon, keys, lines, problem, row, search, small, speech, tag } from '../kit.mjs'
import { gap, select } from '../data.mjs'

const wrapBox = (style, ...c) => div(`display:flex;flex-wrap:wrap;gap:10px;${style}`, ...c)
const bar = () => row(div('flex:1;min-width:0', search('Search orders', { ghost: true })), div('width:150px;flex:none', select('Status')))
const count = (t) => `<div style="font-weight:600;font-size:19px">${t}</div>`
const orderRow = (name, amount) => between(`<b style="font-size:19px">${name}</b>`, small(amount))
const MANY = ['Status: Paid', 'Date: April', 'Region: West', 'Owner: Jane Miller', 'Plan: Pro']
// A chip whose remove button can show a focus ring.
const removable = (t, ring = false) => `<span class="chip">${t}<span style="display:inline-flex;border-radius:6px;margin:-4px -6px -4px 6px;padding:4px;${ring ? 'outline:3px solid #006eee;outline-offset:-1px;' : ''}">${icon('x', 16)}</span></span>`

export default {
  // When to use
  'Dùng filter để giúp người dùng duyệt tập dữ liệu lớn.': crop(
    between(h1('Orders'), small('1,284 orders')), bar(), wrapBox('', chip('Status: Paid')), count('Showing 86 of 1,284'),
    div('display:flex;flex-direction:column;gap:12px', orderRow('Acme', '$1,240.00'), orderRow('Initech', '$75.50'), orderRow('Hooli', '$130.00')), tag('Large list narrowed to what matters')),

  // Filter badges
  'Khi các badge bộ lọc vượt quá một dòng, xuống dòng tiếp theo.': crop(
    h1('Orders'), bar(), wrapBox('', ...MANY.map((t) => chip(t))), lines(92, 84, 96), tag('Row full? The next badge wraps below')),
  'Bắt đầu dòng badge mới khi dòng hiện tại chưa đầy.': crop(
    h1('Orders'), bar(), div('display:flex;flex-direction:column;gap:10px;align-items:flex-start', chip('Status: Paid'), chip('Date: April'), chip('Region: West')), lines(92, 84), problem('Half the row is empty, and the list is pushed down.')),
  'Để badge tràn hoặc bị container cắt mất.': crop(
    h1('Orders'), bar(), div('display:flex;flex-wrap:nowrap;gap:10px;overflow:hidden;border:1.5px solid #cdd3d9;border-radius:9px;padding:10px 12px', ...MANY.map((t) => chip(t))), lines(92, 84), problem('My last filters are cut off. I can’t see or remove them.')),

  // Accessibility
  'Thông báo số kết quả sau khi bộ lọc thay đổi.': crop(
    h1('Orders'), bar(), wrapBox('', chip('Status: Paid'), chip('Region: West')), count('24 results'), gap(2), tag('role="status" aria-live="polite"'), speech('24 results')),
  'Badge bộ lọc bỏ được cần tên truy cập được.': crop(
    h1('Orders'), wrapBox('', removable('Status: Paid', true), chip('Region: West')), gap(2), code('<button aria-label="Remove filter: Status: Paid">'), speech('Remove filter: Status: Paid, button')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(
    h1('Orders'), bar(), wrapBox('', removable('Status: Paid', true), chip('Region: West')), gap(2), keys('Tab', '-Go to the badge'), keys('Enter', '-or', 'Space', '-Remove it')),
}
