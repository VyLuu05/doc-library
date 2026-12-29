import { between, btn, card, code, crop, div, h1, icon, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note } from '../nav.mjs'

const over = (t, align = 'left') => `<div style="font-size:16px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#0058c2;text-align:${align}">${t}</div>`
const title = (t, size = 33, align = 'left') => `<div style="font-size:${size}px;font-weight:700;line-height:1.2;letter-spacing:-.01em;text-align:${align}">${t}</div>`
const desc = (t, align = 'left') => `<div class="p" style="text-align:${align}">${t}</div>`
const comp = (o, t, d, { size = 33, align = 'left' } = {}) => div('display:flex;flex-direction:column;gap:6px', o ? over(o, align) : '', title(t, size, align), d ? desc(d, align) : '')
const ratio = (name, sample, value) => between(row(sample, small(name)), note(value))

export default {
  // Tiêu đề
  'Giữ tiêu đề rõ ràng, ngắn gọn, dễ lướt, mỗi tiêu đề một câu.': crop(
    comp('Plans', 'Pick the plan that fits your team', 'Switch or cancel any time.'),
    gap(6), tag('One short sentence, easy to scan'),
  ),

  // Overline
  'Chỉ dùng overline với tiêu đề từ Display tới H3.': crop(
    ...[['Display', 'Welcome', 44], ['H2', 'Your team', 30], ['H3', 'Recent activity', 24]].map(([lvl, t, size]) =>
      div('display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:1.5px solid #e3e6ea;padding-bottom:14px', comp('Acme', t, '', { size }), tag(lvl))),
    tag('Overline fits Display to H3'),
  ),
  'Dùng overline để đặt khung cho tiêu đề bằng vài từ.': crop(
    comp('Billing', 'Update your payment method', 'Your plan renews on May 3.'),
    gap(6), tag('Overline: 1 to 3 words that frame the title'),
  ),
  'Dùng overline với tiêu đề H4 hoặc đoạn văn in đậm.': crop(
    card(comp('Account', 'Notification settings', '', { size: 20 }), tag('H4')),
    card(over('Tip'), '<b>Save your work before you leave.</b>', tag('Bold paragraph')),
    gap(2), problem('Small labels everywhere. What matters most?'),
  ),

  // Canh lề
  'Canh cả khối text composition theo section của trang.': crop(
    div('border:1.5px solid #dbe0e5;border-radius:12px;padding:28px 24px;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center',
      comp('Get started', 'Welcome to OXU, Jane', 'Set up your workspace in two minutes.', { align: 'center' }), btn('Start setup')),
    tag('Section centered, block centered'),
  ),
  'Trộn nhiều cách canh lề trong một text composition.': crop(
    div('display:flex;flex-direction:column;gap:6px;border:1.5px solid #dbe0e5;border-radius:12px;padding:24px', over('Get started', 'left'), title('Welcome to OXU, Jane', 33, 'center'), desc('Set up your workspace in two minutes.', 'right')),
    gap(2), problem('Where do I start reading? My eyes keep jumping.'),
  ),

  // Accessibility
  'Dùng đúng cấp heading cho tiêu đề; overline không phải heading.': crop(
    comp('Billing', 'Update your payment method', ''),
    code('<p class="overline">Billing</p>', '<h2>Update your payment method</h2>'),
    speech('Heading level 2, Update your payment method'),
    tag('Overline stays a plain paragraph'),
  ),
  'Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.': crop(
    h1('Contrast'),
    ratio('Text', `<span style="color:#5a626b;font-size:20px;font-weight:500">Due May 3</span>`, '6.18:1'),
    ratio('Icon', icon('calendar', 28, '#66717d'), '4.97:1'),
    ratio('Border', `<span style="display:inline-block;width:110px;height:36px;border:2px solid #7d8791;border-radius:8px"></span>`, '3.65:1'),
    gap(2), small('Text needs 4.5:1. Icons and borders need 3:1.'),
  ),
}
