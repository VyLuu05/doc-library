import { badge, btn, card, center, code, crop, cursor, div, h1, icon, lines, problem, row, small, speech, tag } from '../kit.mjs'
import { app, layer, mini, minis, phoneBar, scrollbar, spinner } from '../nav.mjs'
import { event, gap, timeline, tip } from '../data.mjs'

const B = '#006eee', G = '#217403', R = '#dc2626', S = '#66717d'
const E = {
  created: ['plus', S, '<b>Jane Miller</b> created the order', '5 hours ago'],
  approved: ['check', G, '<b>Tom Baker</b> approved the order', '2 hours ago'],
  paid: ['card', B, '<b>Acme</b> paid $420', '1 hour ago'],
  sent: ['box', B, '<b>Jane Miller</b> sent the package', '20 minutes ago'],
  failed: ['warning', R, '<b>Payment failed</b> for Acme', '3 hours ago'],
}
const title = h1('Order 1042')
const main = [E.sent, E.paid, E.approved, E.created]
const day = (t) => div('font-size:17px;font-weight:600;color:#434b54;background:#f1f4f7;border-radius:7px;padding:6px 12px', t)
const dots = (n, fresh = 0, top = 18, hl = -1) => layer(`left:16px;right:20px;top:${top}px;display:flex;flex-direction:column;gap:17px`, ...Array.from({ length: n }, (_, i) => `<div style="display:flex;align-items:center;gap:10px;${i === hl ? 'background:#e8f2ff;outline:7px solid #e8f2ff;' : ''}"><i style="width:18px;height:18px;border-radius:50%;background:${i < fresh ? G : B}"></i><i style="flex:1;height:11px;border-radius:6px;background:${i < fresh ? '#b9ddb0' : '#dbe0e5'}"></i></div>`))

export default {
  // Content
  'Mỗi sự kiện cho biết **ai làm gì, khi nào**.': crop(title, timeline(main), tag('Who + did what + when')),
  'Dùng thời gian tương đối (2h ago), hover thì thấy ngày chính xác.': crop(title, div('position:relative', timeline([['box', B, '<b>Jane Miller</b> sent the package', '20m ago'], ['card', B, '<b>Acme</b> paid $420', '1h ago'], ['check', G, '<b>Tom Baker</b> approved the order', '2h ago']]), tip('left:136px;top:188px', 'Apr 16, 2027, 9:42 AM (GMT+7)'), cursor(92, 186))),
  'Nhóm sự kiện theo ngày.': crop(title, day('Today, April 16'), timeline([E.sent, E.paid]), day('Yesterday, April 15'), timeline([['check', G, '<b>Tom Baker</b> approved the order', '4:10 PM'], ['plus', S, '<b>Jane Miller</b> created the order', '2:05 PM']])),
  'Hiện timestamp thô hoặc mã hệ thống.': crop(title, timeline([['', S, 'EVT_SHIP_DISPATCHED', '2027-04-16T04:22:09.118Z'], ['', S, 'EVT_PAY_CAPTURE_OK', '2027-04-16T03:42:51.004Z'], ['', S, 'EVT_APPR_LVL1 uid=88213', '2027-04-16T02:42:00.731Z']]), problem('I’m not a computer. What happened?')),
  'Trộn múi giờ mà không nói rõ đang dùng múi giờ nào.': crop(title, timeline([['box', B, '<b>Jane Miller</b> sent the package', '11:22 AM'], ['card', B, '<b>Acme</b> paid $420', '3:42 AM'], ['check', G, '<b>Tom Baker</b> approved the order', '7:42 PM']]), problem('Paid at 3:42 AM? Whose time is this?')),

  // Accessibility
  'Dùng danh sách có thứ tự với thẻ `time`.': crop(title, timeline([E.paid, E.approved]), code('<ol>', '  <li>Acme paid $420', '    <time datetime="2027-04-16">1 hour ago</time>'.replace('2027-04-16', '…')), speech('List, 2 items. Acme paid $420, 1 hour ago')),
  'Icon trạng thái có nhãn chữ.': crop(title, timeline([['check', G, `${badge('Approved', 'ok')}`, 'Tom Baker · 2 hours ago'], ['warning', R, `${badge('Failed', 'bad')}`, 'Payment · 3 hours ago'], ['clock', S, `${badge('Waiting')}`, 'Review · 5 hours ago']]), speech('Approved, Tom Baker, 2 hours ago')),
  'Chỉ dựa vào màu hoặc icon để thể hiện trạng thái.': crop(title, timeline([['', G, 'Order 1042', '1 hour ago'], ['', R, 'Order 1042', '2 hours ago'], ['', '#e0a100', 'Order 1042', '3 hours ago'], ['', G, 'Order 1042', '5 hours ago']]), problem('What does a red dot mean?')),
  'Tự cuộn khi có sự kiện mới.': crop(title, minis(mini('I’m reading here', { h: 290 }, dots(9, 0, -20, 4), scrollbar(55)), mini('New event arrives', { h: 290 }, dots(9, 1), scrollbar(0))), problem('It jumped to the top while I was reading.')),

  // Visual design
  'Đường dọc rõ ràng với các điểm đánh dấu sự kiện.': crop(title, gap(4), timeline(main, { size: 48 })),
  'Làm nổi sự kiện quan trọng (lỗi, phê duyệt).': crop(title, timeline([['', '#a9b4be', 'Jane Miller added a note', '1 hour ago'], ['warning', R, '<b>Payment failed</b> for Acme', '2 hours ago', '', 'background:#fdecec;border:1.5px solid #f3b4b4;border-radius:10px;padding:12px 16px'], ['check', G, '<b>Tom Baker</b> approved the order', '3 hours ago', '', 'background:#eefae6;border:1.5px solid #b3dd9b;border-radius:10px;padding:12px 16px'], ['', '#a9b4be', 'Jane Miller created the order', '5 hours ago']])),
  'Để mọi sự kiện trông quan trọng như nhau.': crop(title, timeline(['Jane viewed the order', 'Tom changed a tag', 'Payment failed for Acme', 'Jane viewed the order', 'Jane fixed a typo', 'Tom viewed the order'].map((t) => ['', S, t, '']), { size: 26 }), problem('I nearly missed the failed payment.')),
  'Dùng quá nhiều kiểu điểm đánh dấu.': crop(title, div('', ...[['star', '#e07b00', '50%', 0], ['rocket', '#7427c4', '8px', 0], ['pin', R, '0', 45], ['bell', '#0b0c0e', '14px 2px', 0], ['plug', G, '50% 0', 0], ['folder', '#c2410c', '2px', 0]].map(([ic, c, r, rot], i) => div('display:flex;gap:16px;align-items:center;height:62px', `<span style="width:${38 + (i % 3) * 7}px;height:${38 + (i % 3) * 7}px;background:${c};border-radius:${r};transform:rotate(${rot}deg);display:flex;align-items:center;justify-content:center">${icon(ic, 24, '#fff')}</span>`, ['Order created', 'Order sent', 'Address changed', 'Reminder sent', 'Payment linked', 'Order filed'][i]))), problem('Six shapes to learn. What’s the logic?')),

  // Behavior
  'Sự kiện mới nhất lên đầu, trừ khi thứ tự quan trọng.': crop(title, small('Newest first'), timeline([['box', B, '<b>Jane Miller</b> sent the package '+badge('New', 'ok'), '20 minutes ago'], E.paid, E.approved, E.created])),
  'Tải sự kiện cũ hơn bằng Load more.': crop(title, timeline([E.sent, E.paid, E.approved]), btn('Load older events', 'outline'), center(small('Showing 3 of 24'))),
  'Có bộ lọc theo loại sự kiện.': crop(title, div('display:flex;gap:10px', '<span class="btn outline sm">All</span>', `<span class="btn primary sm">${icon('check', 18)}Payments</span>`, '<span class="btn outline sm">Shipping</span>', '<span class="btn outline sm">Notes</span>'), gap(2), timeline([E.paid, E.failed, ['card', B, '<b>Acme</b> added a new card', '4 hours ago']]), small('3 payment events')),
  'Tải toàn bộ lịch sử một lần.': crop(title, div('position:relative;height:250px;overflow:hidden', timeline(Array.from({ length: 12 }, (_, i) => ['', S, `<span style="font-size:14px">Event ${2400 - i}</span>`, '']), { size: 14 }).replaceAll('20px;font-size:19px', '1px;font-size:14px')), row(spinner(28), '<b>Loading 2,400 events…</b>'), problem('I only need what happened today.')),
  'Làm người dùng mất vị trí khi có sự kiện mới.': crop(title, minis(mini('Before', { h: 290 }, dots(8, 0, 18, 2)), mini('After 3 new events', { h: 290 }, dots(8, 3, 18, 5))), problem('The event I was reading moved down.')),

  // Layout & positioning
  'Timestamp căn thẳng trong một cột.': crop(title, gap(4), div('position:relative', timeline([['box', B, 'Jane sent the package', '11:22 AM'], ['card', B, 'Acme paid $420', '10:42 AM'], ['check', G, 'Tom approved the order', '9:42 AM'], ['plus', S, 'Jane created the order', '6:40 AM']], { col: 86 }), layer('left:91px;top:-4px;bottom:0;border-left:3px dashed #7427c4')), tag('Every time lines up on the right')),
  'Mobile dùng layout một cột.': app(phoneBar(), h1('Order 1042'), timeline([['box', B, '<b>Jane</b> sent the package', '20 minutes ago'], ['card', B, '<b>Acme</b> paid $420', '1 hour ago'], ['check', G, '<b>Tom</b> approved the order', '2 hours ago'], ['plus', S, '<b>Jane</b> created the order', '5 hours ago']])),
  'Xếp sự kiện xen kẽ trái/phải trên màn hình hẹp.': app(phoneBar(), h1('Order 1042'), div('position:relative;height:310px', layer('left:50%;top:0;bottom:0;width:3px;margin-left:-1px;background:#cdd5dc'), ...['Jane sent the package from Hanoi', 'Acme paid $420 by card', 'Tom Baker approved the order', 'Jane Miller created the order'].map((t, i) => layer(`top:${i * 76}px;${i % 2 ? 'left:58%;right:0' : 'left:0;right:58%;text-align:right'};font-size:16px;line-height:1.3`, t) + layer(`top:${i * 76 + 6}px;left:50%;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:${B}`))), problem('My eyes zigzag down the page.')),
}
