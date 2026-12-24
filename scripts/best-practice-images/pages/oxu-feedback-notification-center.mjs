import { between, btn, center, code, crop, div, h1, h2, icon, link, lines, problem, small, speech, tag } from '../kit.mjs'
import { layer, outline, siteBar, web } from '../nav.mjs'
import { gap } from '../data.mjs'
import { bell, news, shadow, topBar } from '../feedback.mjs'

const A = ['Tom Baker', 'approved your order', '5 minutes ago']
const B = ['Anna Lee', 'commented on “April&nbsp;report”', '2 hours ago', { color: '#0b7a75' }]
const C = ['Kim Tran', 'invited you to “Sales”', 'Yesterday', { unread: false, color: '#b4530a' }]
const cut = (s) => s.replace('border-bottom:1.5px solid #e3e6ea;padding-bottom:11px', '')
const line = (i) => div('display:flex;gap:8px;align-items:center', `<i style="width:26px;height:26px;border-radius:50%;background:${['#7427c4', '#0b7a75', '#b4530a'][i % 3]};flex:none"></i>`, div('flex:1', '<i style="display:block;height:8px;border-radius:4px;background:#cdd3d9;margin-bottom:6px"></i><i style="display:block;height:8px;border-radius:4px;background:#e3e6ea;width:60%"></i>'))

export default {
  // Content
  'Mỗi mục cho biết ai, làm gì, khi nào.': crop(h1('Notifications'), news(...A), news(...B), news(...C), tag('Who + what + when')),
  'Dùng thời gian tương đối.': crop(h1('Notifications'), ...[A, B, C].map(([a, b, t, o]) => news(a, b, `<span style="position:relative;display:inline-block;margin-top:4px">${t}${outline('inset:-2px -8px')}</span>`, o))),
  'Gửi thông báo cho mọi sự kiện nhỏ.': crop(between(h1('Notifications'), bell('99+')), news('Tom Baker', 'opened a report', '1 minute ago'), news('Tom Baker', 'read a comment', '1 minute ago'), news('Tom Baker', 'closed a report', '2 minutes ago'), news('Anna Lee', 'signed in', '2 minutes ago', { color: '#0b7a75' }), problem('My order was approved.<br>I missed it in all this noise.')),

  // Accessibility
  'Đưa số chưa đọc vào tên truy cập của nút chuông.': crop(topBar('3'), gap(4), h1('Good morning, Jane'), lines(90, 76), gap(4), code('<button aria-label="Notifications, 3 unread">'), speech('Notifications, 3 unread, button')),
  'Thông báo mới được đọc một cách nhẹ nhàng (polite).': crop(topBar('4'), gap(4), h1('April report'), lines(90, 76, 84), tag('aria-live="polite"'), speech('April report, heading level 1'), speech('New notification: Tom approved your order'), small('It waits until the screen reader finishes its sentence.')),
  'Chỉ dựa vào màu của badge.': crop(h1('Three bells'), div('display:flex;justify-content:space-around;padding:36px 0;border:1.5px solid #cdd3d9;border-radius:12px', bell('', '#d42222', 64), bell('', '#e0a100', 64), bell('', '#217403', 64)), problem('Red, yellow, green.<br>How many messages do I have?')),

  // Layout & positioning
  'Desktop mở panel dạng dropdown, mobile mở toàn màn hình.': crop(h1('Notifications'), div('display:flex;gap:26px;align-items:flex-start', div('flex:1', div('height:330px;border:3px solid #8c9baa;border-radius:16px;position:relative;overflow:hidden;padding:14px', between('<b>OXU</b>', icon('bell', 22)), '<div style="height:20px"></div>', lines(40, 34, 38, 30), layer(`right:12px;top:48px;width:176px;background:#fff;border:1.5px solid #cdd3d9;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;${shadow}`, line(0), line(1), line(2))), '<div style="text-align:center;font-weight:600;margin-top:10px">Desktop</div>'), div('width:182px', div('height:330px;border:3px solid #8c9baa;border-radius:24px;padding:18px 14px;display:flex;flex-direction:column;gap:18px', between('<b style="font-size:17px">Notifications</b>', icon('x', 20)), ...[0, 1, 2, 3, 4].map(line)), '<div style="text-align:center;font-weight:600;margin-top:10px">Mobile</div>'))),
  'Có link tới trang thông báo đầy đủ.': web(siteBar('Reports', 'Team'), h1('Reports'), lines(92, 84, 96, 60, 88, 94), layer(`right:20px;top:8px;width:404px;background:#fff;border:1.5px solid #cdd3d9;border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:12px;z-index:3;${shadow}`, h2('Notifications'), news(...A), news(...B), news(...C), div('position:relative;text-align:center;padding:4px 0', link('See all notifications'), outline('inset:-6px 40px')))),
  'Để panel che các hành động chính.': web(siteBar('Orders', 'Team'), between(h1('Order 1042'), btn('Approve', 'primary', 'sm')), lines(92, 84, 96, 60, 88), layer(`right:14px;top:4px;width:270px;background:#fff;border:1.5px solid #cdd3d9;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px;z-index:3;${shadow}`, '<b>Notifications</b>', news(...A), cut(news(...B))), gap(100), problem('Tom told me to press “Approve”.<br>It is under this panel.')),
}
