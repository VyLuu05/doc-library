import { btn, between, card, center, crop, div, field, h1, h2, icon, keys, lines, problem, small, speech, tag, error } from '../kit.mjs'
import { app, layer, mini, minis, outline, phoneBar, siteBar, web } from '../nav.mjs'
import { gap } from '../data.mjs'
import { popup } from '../surface.mjs'
import { notice, shadow } from '../feedback.mjs'

const saved = (o = {}) => notice('ok', 'Report saved', '', { close: true, ...o })
const bar = siteBar('Reports', 'Team', 'Billing')
const page = [h1('April report'), lines(92, 84, 96, 60, 88, 94)]
const at = (style, ...c) => layer(`z-index:3;width:300px;border-radius:11px;${style}`, ...c)
const lift = { style: shadow }

export default {
  // Content
  'Chọn loại theo mức độ nghiêm trọng: success, info, warning, error.': crop(h1('Four kinds'), notice('ok', 'Report saved', 'Your team can see it now.'), notice('info', 'New: dark mode', 'Turn it on in Settings.'), notice('warn', 'Your trial ends in 3 days', 'Choose a plan to keep your reports.'), notice('bad', 'Payment failed', 'Check your card and try again.')),
  'Thông báo ngắn, nói rõ chuyện gì đã xảy ra.': crop(...page, gap(8), notice('ok', 'Invite sent to tom@acme.com', '', { close: true }), tag('What happened, in one line')),
  'Có Undo hoặc Retry khi có thể.': crop(h1('Reports'), lines(92, 84, 60), gap(8), div('position:relative', notice('ok', 'Report deleted', '', { action: 'Undo', close: true }), outline('right:41px;top:8px;width:64px;height:38px')), div('position:relative', notice('bad', 'File not uploaded', '', { action: 'Retry', close: true }), outline('right:41px;top:8px;width:64px;height:38px'))),
  'Dùng một thông báo chung chung cho mọi sự kiện.': crop(h1('Reports'), small('You saved a report'), notice('info', 'Action completed'), small('You deleted a report'), notice('info', 'Action completed'), small('Your payment failed'), notice('info', 'Action completed'), problem('Which action? Was it good or bad?')),
  'Dùng mã lỗi kỹ thuật mà không giải thích.': crop(...page, gap(8), notice('bad', 'ERR_0x80070057: E_INVALIDARG', '', { close: true }), problem('What is this? Is my report lost?')),
  'Tự đóng thông báo lỗi.': crop(h1('Pay invoice'), small('Second 1'), notice('bad', 'Payment failed', 'Check your card and try again.'), small('Second 3'), div('border:2px dashed #a3abb3;border-radius:11px;height:78px;display:flex;align-items:center;justify-content:center;color:#5a626b;font-size:18px', 'The message is gone'), problem('I looked away for a moment.<br>Did I pay or not?')),

  // Accessibility
  'Dùng `role="status"` cho toast và `role="alert"` cho lỗi.': crop(h1('Reports'), saved(), tag('role="status"'), speech('Report saved'), gap(4), notice('bad', 'Payment failed', '', { close: true }), tag('role="alert"'), speech('Alert: Payment failed')),
  'Cho người dùng đủ thời gian đọc (ít nhất 5 giây).': crop(...page, gap(8), div('position:relative', saved(), '<i style="position:absolute;left:0;bottom:0;height:5px;width:62%;background:#217403;border-radius:0 0 0 11px"></i>'), tag('Stays 8 seconds. Stops while you point at it')),
  'Hành động trong toast dùng được bằng bàn phím.': crop(...page, gap(8), notice('ok', 'Report deleted', '', { action: '<span class="ring" style="border-radius:6px;padding:2px 6px">Undo</span>', close: true }), keys('Tab', '-Go to Undo', 'Enter', '-Undo'), speech('Undo, button')),
  'Chuyển focus tới toast không quan trọng.': crop(h1('Write a message'), field('To', 'Tom Baker'), field('Message', 'Hi Tom, the April rep'), div('border-radius:11px', notice('info', 'Draft saved', '', { close: true })).replace('style="border-radius:11px"', 'class="ring" style="border-radius:11px"'), problem('I was typing. The focus jumped<br>to this note and I lost my place.')),
  'Chỉ dùng màu để thể hiện mức độ nghiêm trọng.': crop(h1('Notifications'), ...[['#b5dda3', '#edf9e7'], ['#efcf8d', '#fff4dc'], ['#f3b8b8', '#fdecec']].map(([l, b]) => div(`border:1.5px solid ${l};background:${b};border-radius:11px;padding:18px 16px;font-weight:600`, 'Update on your payment')), gap(4), problem('They look the same to me.<br>Which one is the bad news?')),

  // Visual design
  'Mỗi loại có icon và màu tương ứng.': crop(h1('Notifications'), div('position:relative;display:flex;flex-direction:column;gap:14px', notice('ok', 'Report saved'), notice('info', 'New: dark mode'), notice('warn', 'Your trial ends in 3 days'), notice('bad', 'Payment failed'), outline('left:9px;top:-8px;bottom:-8px;width:40px')), gap(4), tag('Icon and color say the same thing')),
  'Mỗi lúc chỉ hiện một toast, hoặc xếp chồng tối đa ba.': web(bar, ...page, at('right:22px;bottom:22px;display:flex;flex-direction:column;gap:10px', notice('ok', 'Report saved', '', lift), notice('ok', 'Invite sent', '', lift), notice('info', 'Export is ready', '', lift)), layer('left:28px;bottom:28px', tag('3 at most'))),
  'Chồng banner, toast và dialog tranh giành nhau.': popup({ behind: notice('warn', 'Your trial ends in 3 days') + h1('Reports') + lines(92, 84, 96, 60), width: 400, trouble: 'Three messages at once. Which one first?', extra: layer('right:20px;bottom:18px;width:280px;z-index:4', notice('ok', 'Report saved', '', lift)) }, h2('Rate OXU'), '<span>Do you like our product?</span>', btn('Rate now')),
  'Animation gây mất tập trung.': crop(...page, gap(30), div('position:relative;height:110px', ...[[-7, 0, 0.25], [6, 22, 0.4], [-4, 44, 1]].map(([r, l, o]) => layer(`left:${l}px;top:20px;width:400px;transform:rotate(${r}deg);opacity:${o}`, saved()))), problem('It shakes and jumps. I can’t read my report.')),

  // Layout & positioning
  'Toast ở một góc cố định (desktop: dưới hoặc trên bên phải; mobile: phía dưới).': crop(h1('Same corner every time'), div('display:flex;gap:26px;align-items:flex-start', ...[['Desktop', 'flex:1', 16, 'right:12px;bottom:12px;width:170px'], ['Mobile', 'width:182px', 24, 'left:10px;right:10px;bottom:12px']].map(([n, w, r, pos]) => div(w, div(`height:310px;border:3px solid #8c9baa;border-radius:${r}px;position:relative;padding:20px 16px`, '<b>April report</b>', '<div style="height:16px"></div>', lines(92, 84, 96, 60), layer(`${pos};border:1.5px solid #b5dda3;background:#edf9e7;border-radius:9px;padding:10px 12px;font-size:16px;font-weight:600;color:#217403;display:flex;gap:8px;align-items:center`, icon('check', 20, '#217403'), 'Saved')), `<div style="text-align:center;font-weight:600;margin-top:10px">${n}</div>`)))),
  'Thông báo inline đặt gần phần giao diện liên quan.': crop(h1('Payment'), card(h2('Your card'), notice('bad', 'This card has expired', 'Add a new card to pay.'), between('<b>Visa ending 4242</b>', btn('Change card', 'outline', 'sm'))), card(h2('Your plan'), between('<b>Business</b>', small('$49 per month'))), tag('The message sits on the card with the problem')),
  'Che hành động chính hoặc điều hướng.': app(phoneBar(), h1('Order 1042'), lines(92, 84, 96, 60, 88), gap(120), problem('“Send order” is under this message.'), layer('left:24px;right:24px;bottom:24px', btn('Send order')), layer('left:16px;right:16px;bottom:16px;z-index:3', notice('info', 'New: dark mode', 'Turn it on in Settings.', { close: true, style: shadow }))),
  'Làm layout trang xê dịch khi toast xuất hiện.': crop(h1('Reports'), minis(mini('Before', { h: 300, style: 'padding:16px' }, '<b>April report</b><div style="height:14px"></div>', lines(92, 70), '<div style="height:16px"></div>', btn('Open', 'primary', 'sm')), mini('Toast appears', { h: 300, style: 'padding:16px' }, notice('ok', 'Saved', '', { style: 'padding:14px 12px;margin-bottom:46px;' }), '<b>April report</b><div style="height:14px"></div>', lines(92, 70), '<div style="height:16px"></div>', btn('Open', 'primary', 'sm'))), problem('The page moved down.<br>I pressed the wrong thing.')),
}
