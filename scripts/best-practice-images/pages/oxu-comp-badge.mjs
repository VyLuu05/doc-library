import { between, card, code, crop, div, h1, h2, icon, p, problem, row, small, speech, stack, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note, outline } from '../nav.mjs'

const KINDS = {
  grey: ['#434b54', '#eceff2'],
  ok: ['#1d6803', '#e9f7e2'],
  warn: ['#8a4b00', '#fff1d6'],
  bad: ['#b91c1c', '#fde8e8'],
  info: ['#0058c2', '#e8f2ff'],
  tip: ['#5b1b9e', '#f3ecfb'],
}
const SEM_ICON = { ok: 'check', warn: 'warning', bad: 'x', info: 'info', tip: 'star' }

/** Simple / semantic badge. `ic` = icon name, `extra` = inline style. */
const pill = (t, kind = 'grey', ic = '', extra = '') => {
  const [fg, bg] = KINDS[kind]
  return `<span style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:99px;font-size:17px;font-weight:600;white-space:nowrap;flex:none;background:${bg};color:${fg};${extra}">${ic ? icon(ic, 16, fg) : ''}${t}</span>`
}
const sem = (t, kind) => pill(t, kind, SEM_ICON[kind])
/** Multi-input badge with the X action. */
const filter = (t, extra = '', ring = false) =>
  `<span style="display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 8px 0 14px;border-radius:99px;border:1.5px solid #7d8791;background:#fff;font-size:17px;font-weight:600;color:#434b54;white-space:nowrap;flex:none;${ring ? 'outline:3px solid #006eee;outline-offset:3px;' : ''}${extra}">${t}${icon('x', 16, '#434b54')}</span>`
/** Notification badge: large (count) or small (dot). */
const count = (n, style = '') => `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 7px;border-radius:13px;background:#c81e1e;color:#fff;font-size:16px;font-weight:700;border:2px solid #fff;flex:none;${style}">${n}</span>`
const dot = (style = '') => `<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#c81e1e;border:2px solid #fff;flex:none;${style}"></span>`
const at = (style, ...c) => `<span style="position:absolute;${style}">${c.join('')}</span>`
const iconBox = (name, ...c) => div('position:relative;width:56px;height:56px;flex:none;border:1.5px solid #cdd3d9;border-radius:9px;display:flex;align-items:center;justify-content:center', icon(name, 28, '#3f444a'), ...c)
const ratio = (name, sample, value) => between(row(sample, small(name)), note(value))

export default {
  // Nội dung
  'Dùng badge để hỗ trợ nội dung chính, không thay thế nó.': crop(
    card(row('<b style="font-size:24px">Invoice 1042</b>', pill('Paid', 'ok', 'check')), p('Acme · $420 · Due May 3'), small('Sent to jane@acme.com')),
    tag('Content leads; the badge only adds a hint')),
  'Chọn icon phù hợp và giữ chữ trong badge rõ ràng, ngắn gọn.': crop(
    h1('Team'),
    stack(14, row(pill('Admin', 'grey', 'shield'), small('Jane Miller')), row(pill('Invited', 'info', 'mail'), small('jane@acme.com')), row(pill('Due soon', 'warn', 'clock'), small('Acme renewal'))),
    tag('Icon matches the word; one or two words')),
  'Dùng semantic badge để thể hiện trạng thái.': crop(
    h1('Order status'),
    stack(14, row(sem('Paid', 'ok'), sem('Pending', 'warn'), sem('Failed', 'bad')), row(sem('Shipped', 'info'), sem('Tip', 'tip'))),
    tag('Semantic badge: success, warning, error, info, tip')),
  'Cắt nhãn badge khi cần.': crop(
    h1('Plans'),
    card(row('<b>Acme</b>', pill('<span style="max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Enterprise annual plan with extra seats</span>', 'info', 'star')), small('Renews on May 3')),
    gap(2), tag('Long label is cut with …')),
  'Để badge bị cắt mất hoặc va chạm với thành phần khác.': crop(
    h1('Projects'),
    div('position:relative;height:120px;overflow:hidden;border:1.5px solid #dbe0e5;border-radius:12px;padding:20px 22px', '<b style="font-size:24px;white-space:nowrap">Website redesign for Acme</b>', at('right:-28px;top:20px', pill('In review', 'warn', 'clock')), div('margin-top:10px', small('Due May 3'))),
    gap(4), problem('Half the status is cut off. I cannot read it.')),

  // Vị trí
  'Đảo vị trí badge cho ngôn ngữ viết từ phải sang trái.': crop(
    h1('Inbox'),
    div('border:1.5px solid #dbe0e5;border-radius:12px;padding:16px 22px', between('<b>Messages</b>', count(3, 'border-color:#fff'))),
    div('direction:rtl;border:1.5px solid #dbe0e5;border-radius:12px;padding:16px 22px', between('<b>Messages</b>', count(3, 'border-color:#fff'))),
    row(note('LTR: badge on the right'), note('RTL: badge on the left'))),
  'Khi icon có badge đi kèm chữ hoặc thành phần khác phía sau, đặt large badge ở mép cuối.': crop(
    h1('Menu'),
    div('display:flex;align-items:center;gap:14px;border:1.5px solid #dbe0e5;border-radius:12px;padding:14px 20px', icon('mail', 28, '#3f444a'), '<b style="flex:1">Messages</b>', count(12)),
    gap(4), tag('Large badge sits at the end edge')),
  'Di chuyển badge tuỳ ý hoặc đặt badge đè lên icon; badge có vị trí cố định.': crop(
    h1('Alerts'),
    row(div('position:relative;width:80px;height:80px;flex:none;display:flex;align-items:center;justify-content:center', icon('bell', 48, '#3f444a'), at('left:27px;top:27px', count(3))),
      div('position:relative;width:80px;height:80px;flex:none;display:flex;align-items:center;justify-content:center', icon('bell', 48, '#3f444a'), at('left:0;bottom:0', dot()))),
    gap(4), problem('The badge covers the bell or floats away.')),
  'Dùng large badge khi nó có thể đè lên thành phần phía sau; đặt ở mép cuối hoặc dùng small badge.': crop(
    h1('Menu'),
    div('display:flex;align-items:center;gap:6px;border:1.5px solid #dbe0e5;border-radius:12px;padding:14px 20px', div('position:relative;width:28px;height:28px', icon('mail', 28, '#3f444a'), at('left:16px;top:-14px;z-index:2', count(12))), '<b>Messages</b>'),
    gap(4), problem('The count sits on top of the word Messages.')),

  // Màu
  'Dùng màu badge mặc định.': crop(
    h1('Customers'),
    stack(14, row(pill('Retail', 'grey'), pill('Active', 'ok', 'check'), pill('Overdue', 'bad', 'x'), pill('New', 'info', 'info'))),
    tag('Default badge colors')),
  'Dùng màu tuỳ chỉnh cho khung và chữ của badge. Nếu bắt buộc, đảm bảo tương phản ít nhất 3:1.': crop(
    h1('Customers'),
    row(`<span style="display:inline-flex;align-items:center;height:30px;padding:0 14px;border-radius:99px;font-size:17px;font-weight:600;color:#e0a800;background:#fff6cf;border:1.5px solid #f3dc8a">Pending</span>`, `<span style="display:inline-flex;align-items:center;height:30px;padding:0 14px;border-radius:99px;font-size:17px;font-weight:600;color:#e0a800;background:#fff6cf;border:1.5px solid #f3dc8a">Trial</span>`),
    gap(4), problem('Yellow on yellow is only 1.97:1. I can barely read it.')),

  // Accessibility
  'Không chỉ dựa vào màu; semantic badge có icon và chữ.': crop(
    h1('Order status'),
    row(sem('Paid', 'ok'), sem('Pending', 'warn'), sem('Failed', 'bad')),
    div('filter:grayscale(1)', row(sem('Paid', 'ok'), sem('Pending', 'warn'), sem('Failed', 'bad'))),
    tag('In grayscale you still tell them apart')),
  'Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.': crop(
    h1('Contrast'),
    ratio('Text', pill('Info', 'info'), '5.85:1'),
    ratio('Icon', `<span style="display:inline-flex;background:#e8f2ff;border-radius:99px;padding:6px">${icon('info', 20, '#0058c2')}</span>`, '5.85:1'),
    ratio('Border', filter('Active', 'margin-right:4px'), '3.65:1'),
    small('Text needs 4.5:1. Icons and borders need 3:1.')),
  'Với notification badge, đặt nhãn truy cập được cho phần tử cha, như “Messages, 3 unread”.': crop(
    h1('Inbox'),
    div('display:flex;gap:30px;align-items:center;padding:6px 0 0 6px', iconBox('mail', at('right:-12px;top:-12px', count(3))), div('', tag('aria-label="Messages, 3 unread"'))),
    gap(2), code('<button aria-label="Messages, 3 unread">'), speech('Messages, 3 unread, button')),
  'Hành động bỏ (“X”) trên multi-input badge cần tên truy cập được, như “Remove filter: Active”.': crop(
    h1('Filters'),
    row(filter('Active', '', true), filter('Acme')),
    gap(2), code('<button aria-label="Remove filter: Active">'), speech('Remove filter: Active, button')),
}
