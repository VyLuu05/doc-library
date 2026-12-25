import { card, code, crop, div, field, h1, h2, icon, lines, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

const TONE = { info: ['info', '#0058c2', '#eaf3ff', '#b3d3fb'], ok: ['check', '#217403', '#edf9e7', '#b5dda3'], warn: ['warning', '#8a5300', '#fff4dc', '#efcf8d'], bad: ['warning', '#b91c1c', '#fdecec', '#f3b8b8'] }
const CIRCLE = { info: 'info', ok: 'check', warn: 'warning', bad: 'warning' }

/** One banner: outline icon, message, optional link and close button. */
const banner = (kind, msg, { action = '', close = true, ring = false, mark = true, style = '' } = {}) => {
  const [, c, bg, line] = TONE[kind]
  return div(`display:flex;gap:12px;align-items:center;background:${bg};border:1.5px solid ${line};border-radius:10px;padding:12px 14px;${style}`,
    mark ? icon(CIRCLE[kind], 24, c) : '',
    `<span style="flex:1;min-width:0;font-size:18px;line-height:1.35;color:#0b0c0e">${msg}</span>`,
    action && `<b style="font-size:18px;color:#0058c2;white-space:nowrap">${action}</b>`,
    close ? `<span style="display:inline-flex;border-radius:6px;padding:2px;${ring ? 'outline:3px solid #006eee;outline-offset:2px;' : ''}">${icon('x', 22, '#3f444a')}</span>` : '')
}
const link = (t) => `<span class="link">${t}</span>`

export default {
  // Position
  'Đặt banner ở đầu vùng liên quan và gắn mỗi banner với một trang hoặc thành phần cụ thể.': crop(h1('Billing'), card(banner('warn', 'Your card expires soon.', { action: 'Update card' }), h2('Payment method'), small('Visa ending 4242 · Jane Miller'), lines(80, 60)), gap(4), tag('Top of the section it is about')),
  'Để banner đẩy nội dung xuống thay vì che lên nội dung.': crop(banner('info', 'Maintenance on May 3, 9:00 PM.'), h1('Projects'), lines(92, 84, 96, 60), card(h2('Acme website'), lines(88, 70)), tag('Content moves down, nothing is covered')),
  'Chỉ hiện một banner mỗi lúc.': crop(banner('warn', 'Your trial ends in 3 days.', { action: 'Choose plan' }), h1('Projects'), lines(92, 84, 96, 60), lines(88, 70, 94), gap(4), tag('One banner at a time')),

  // Content
  'Viết một thông điệp rõ ràng, ngắn gọn; bỏ phần lặp và chi tiết thừa.': crop(h1('Billing'), banner('bad', 'Payment failed.'), lines(92, 84, 96, 60), gap(6), tag('One clear, short message')),
  'Giúp người dùng hiểu nhanh tác động và bước tiếp theo.': crop(h1('Billing'), banner('bad', 'Payment failed. Acme loses access on May 3.', { action: 'Update card', style: 'align-items:flex-start' }), lines(92, 84, 96, 60), gap(6), row(tag('Impact: loses access'), tag('Next: Update card'))),
  'Dùng icon outline và màu tương ứng để thể hiện loại thông điệp.': crop(banner('info', 'New version available.'), banner('ok', 'Your profile is saved.'), banner('warn', 'Your card expires soon.'), banner('bad', 'Payment failed.'), gap(4), tag('Four types: outline icon + color')),
  'Giữ nhãn link tối đa ba từ và mô tả hành động.': crop(h1('Billing'), banner('bad', 'Payment failed.', { action: 'Update card' }), lines(92, 84, 96, 60), gap(6), tag('Link: 2 words, says what it does')),
  'Chỉ dùng banner cho thông điệp về nội dung của giao diện.': crop(h1('Invoice 1042'), banner('warn', 'This invoice is overdue.', { action: 'Pay now' }), p('Acme · $420 · Due May 3'), lines(90, 76), gap(6), tag('About what is on this page')),

  // Accessibility
  'Dùng `role="status"` cho banner thông tin và chỉ dùng `role="alert"` cho banner quan trọng.': crop(banner('info', 'New version available.'), tag('role="status"'), gap(8), banner('bad', 'Payment failed. Update your card.'), tag('role="alert"'), gap(8), small('Information is polite. Only critical news interrupts.')),
  'Nút đóng cần tên truy cập được, như “Close banner”.': crop(h1('Projects'), banner('info', 'Maintenance on May 3.', { ring: true }), gap(2), code('<button aria-label="Close banner">'), speech('Close banner, button')),
  'Chỉ dựa vào màu để thể hiện loại thông điệp.': crop(h1('Reports'), div('display:flex;flex-direction:column;gap:14px;filter:grayscale(1)', banner('ok', 'Report 1042 status changed.', { mark: false, close: false }), banner('bad', 'Report 1043 status changed.', { mark: false, close: false })), tag('Same banners, seen without color'), gap(2), problem('Without color, I can’t tell good news from an error.')),
}
