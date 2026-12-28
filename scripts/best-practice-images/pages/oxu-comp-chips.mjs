import { btn, code, crop, div, h1, h2, icon, keys, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

/** Chip. on = selected (tick first), ring = keyboard focus, x = removable. */
const chip = (t, { on = false, ring = false, x = false } = {}) =>
  `<span class="${ring ? 'ring' : ''}" style="display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px;border-radius:9px;font-size:18px;font-weight:600;white-space:nowrap;flex:none;${on ? 'background:#e8f2ff;border:1.5px solid #0058c2;color:#0b4a94' : 'background:#fff;border:1.5px solid #767f89;color:#3f444a'}">${on ? icon('check', 18, '#0b4a94') : ''}${t}${x ? icon('x', 18, '#3f444a') : ''}</span>`
const chips = (...c) => div('display:flex;flex-wrap:wrap;gap:12px', ...c)
const ringChips = (...c) => div('display:flex;flex-wrap:wrap;gap:20px;padding:4px', ...c)
const scroller = (...c) => div('display:flex;gap:12px;overflow:hidden;margin-right:-41px', ...c)
const bar = () => div('height:8px;border-radius:4px;background:#eceff2;position:relative;margin-right:41px', div('position:absolute;left:0;top:0;width:42%;height:8px;border-radius:4px;background:#8e9ba8'))
const item = (t, meta) => div('border-bottom:1.5px solid #e3e6ea;padding-bottom:10px', `<b>${t}</b>`, `<div class="small">${meta}</div>`)

export default {
  // Khi nào dùng
  'Dùng chips cho lựa chọn theo ngữ cảnh, bổ sung.': crop(h1('Laptops'), small('Optional filters'), chips(chip('Under $800', { on: true }), chip('In stock'), chip('Free shipping')), item('Acme Book 14', '$749 · In stock'), item('Acme Book 16', '$1,099 · In stock'), tag('Extra, optional: narrow the list')),
  'Dùng chips cho lựa chọn theo việc, và button cho hành động tuyến tính, cố định.': crop(h1('Sales report'), chips(chip('This week', { on: true }), chip('This month'), chip('This year')), tag('Chips: choose what to see'), gap(6), row(btn('Export report', 'outline'), btn('Share', 'outline')), tag('Buttons: fixed actions')),
  'Dùng button cho bước cuối cùng của một việc.': crop(h1('Delivery'), small('Pick one option'), chips(chip('Standard', { on: true }), chip('Express')), gap(6), btn('Place order'), tag('Last step is a button')),
  'Thay hành động chính bằng chips. Hành động đưa người dùng tới bước sau hoặc bước trước luôn là button.': crop(h1('Shipping address'), small('Jane Miller · Acme'), p('12 Main Street'), gap(4), chips(chip('Back'), chip('Next')), gap(2), problem('Is “Next” a filter or a step? I can’t tell.')),
  'Dùng chips để hoàn thành hoặc chuyển tiếp một việc.': crop(h1('Order summary'), p('Acme Book 14 · $749'), gap(4), chips(chip('Pay now'), chip('Confirm order')), gap(2), problem('I thought chips only filter. Did I just pay?')),

  // Bố cục
  'Hiện chips thành một bộ và cho cuộn ngang khi thiếu chỗ.': crop(h1('Jobs'), scroller(chip('All', { on: true }), chip('Design'), chip('Sales'), chip('Support'), chip('Remote'), chip('Marketing')), bar(), tag('One set, scrolls sideways'), item('Product designer', 'Acme · Remote')),
  'Hiện một chip đứng một mình.': crop(h1('Laptops'), chips(chip('Under $800')), item('Acme Book 14', '$749 · In stock'), item('Acme Book 16', '$1,099 · In stock'), gap(2), problem('Only one filter? There’s nothing to choose between.')),

  // Nhãn
  'Giữ nhãn chip ngắn.': crop(h1('Invoices'), chips(chip('Paid', { on: true }), chip('Due soon'), chip('Overdue')), gap(4), tag('Short: 4 to 8 characters'), item('Invoice 1042', 'Acme · $420')),
  'Dùng nhãn chip dài hơn 20 ký tự.': crop(h1('Invoices'), chips(chip('Overdue by more than 30 days')), tag('28 characters'), item('Invoice 1042', 'Acme · $420'), gap(2), problem('Too long to scan. I read it like a sentence.')),

  // Accessibility
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Jobs'), ringChips(chip('All'), chip('Design', { ring: true }), chip('Sales')), gap(4), keys('Tab', '-Go to the chip'), keys('Enter', '-or', 'Space', '-Select it')),
  'Thông báo trạng thái đã chọn của filter chip (`aria-pressed` hoặc `aria-selected`).': crop(h1('Jobs'), chips(chip('Remote', { on: true }), chip('Design')), gap(2), code('<button aria-pressed="true">Remote</button>'), speech('Remote, toggle button, pressed')),
  'Chip bỏ được cần hành động bỏ có tên truy cập được.': crop(h2('Invite people'), small('Sent to'), chips(chip('Jane Miller', { x: true }), chip('jane@acme.com', { x: true })), gap(2), code('<button aria-label="Remove Jane Miller">'), speech('Remove Jane Miller, button')),
}
