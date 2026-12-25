import { code, crop, div, h1, icon, lines, problem, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { notice } from '../feedback.mjs'
import { layer, note, outline } from '../nav.mjs'

// Error needs its own icon (circle + x) so it differs from the warning triangle.
const errIcon = (c) => `<svg class="i" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>`
const kinds = {
  tip: ['info', '#0058c2', '#eaf3ff', '#b3d3fb'],
  ok: ['check', '#217403', '#edf9e7', '#b5dda3'],
  warn: ['warning', '#8a5300', '#fff4dc', '#efcf8d'],
  bad: ['x', '#b91c1c', '#fdecec', '#f3b8b8'],
}
const msg = (kind, title, { text = '', action = '', close = false, mark = true, style = '' } = {}) => {
  const [ic, c, bg, line] = kinds[kind]
  const mk = ic === 'x' ? errIcon(c) : icon(ic, 25, c)
  return div(`display:flex;gap:12px;align-items:${text ? 'flex-start' : 'center'};background:${bg};border:1.5px solid ${line};border-radius:11px;padding:14px 16px;${style}`, mark ? mk : '',
    div('flex:1;min-width:0;line-height:1.35', `<b style="font-size:19px;color:${c}">${title}</b>`, text && `<div style="font-size:17px;color:#33393f">${text}</div>`),
    action && `<b style="font-size:18px;color:#0058c2;white-space:nowrap">${action}</b>`, close ? icon('x', 22, '#5a626b') : '')
}
const page = [h1('Invoices'), lines(92, 84, 70)]

export default {
  'Rõ ràng: nêu mục đích của message và hành động cần làm nếu có.': crop(...page, msg('warn', 'Invoice 1042 is overdue', { text: 'Acme’s payment was due May 3.', action: 'Send reminder' }), gap(2), tag('What happened + what to do')),

  'Cho phép đóng message, trừ khi hành động là quan trọng.': crop(...page,
    div('position:relative', msg('tip', 'New: export to PDF', { text: 'Download any invoice as a PDF.', close: true }), outline('right:6px;top:10px;width:40px;height:40px')),
    gap(2), tag('Close button on a tip')),

  'Chồng các message lên nhau.': crop(h1('Invoices'),
    div('position:relative;height:196px',
      layer('left:0;right:0;top:0', msg('ok', 'Invoice 1042 sent', { text: 'Acme will get it shortly.' })),
      layer('left:14px;right:-14px;top:34px', msg('warn', 'Invoice 1041 is overdue', { text: 'Send a reminder today.' })),
      layer('left:28px;right:-28px;top:68px', msg('bad', 'Payment failed', { text: 'Card ending 4242 was declined.' })),
      layer('left:42px;right:-42px;top:102px', msg('tip', 'New: export to PDF', { text: 'Download any invoice.' }))),
    gap(2), problem('I can’t read them. Which one matters?')),

  'Dùng `role="status"` cho message không quan trọng và `role="alert"` cho lỗi.': crop(
    msg('ok', 'Invoice 1042 sent', { style: 'padding:11px 16px' }), note('role="status"'), speech('Invoice 1042 sent'),
    gap(2), msg('bad', 'Payment failed', { style: 'padding:11px 16px' }), note('role="alert"'), speech('Alert: Payment failed')),

  'Mỗi loại có icon riêng; không chỉ dựa vào màu.': crop(
    msg('tip', 'Tip: try keyboard shortcuts'), msg('ok', 'Changes saved'), msg('warn', 'Storage almost full'), msg('bad', 'Payment failed'),
    tag('Each type has its own icon')),

  'Cho người dùng đủ thời gian đọc message tự đóng.': crop(...page,
    div('', msg('ok', 'Draft saved', { text: 'Invoice 1042 for Acme is saved. You can keep editing.', style: 'border-bottom-left-radius:0;border-bottom-right-radius:0' }),
      div('height:8px;background:#dbe0e5;border-radius:0 0 11px 11px;overflow:hidden', '<i style="display:block;width:70%;height:100%;background:#217403"></i>')),
    gap(2), tag('Time to read · pauses on hover')),
}
