import { badge, between, btn, center, chip, code, crop, cursor, div, h1, h2, icon, keys, lines, link, problem, row, small, speech, tag } from '../kit.mjs'
import { app, layer, mini, minis, outline, phoneBar, row2, spinner, webSide } from '../nav.mjs'
import { gap, group, option, orders, panel } from '../data.mjs'

const STATUS = ['*Due|12', 'Paid|96', 'Late|4'], REGION = ['Asia|38', 'Europe|52', 'Americas|22']
const list = (n = 4) => [['Order 1041', 'Globex · $96'], ['Order 1036', 'Hooli · $310'], ['Order 1029', 'Acme · $75'], ['Order 1024', 'Initech · $140']].slice(0, n).map(([a, b]) => row2(a, b, badge('Due', 'warn')))
const results = (n = 4, count = '12 orders') => [h1('Orders'), small(count), ...list(n)]
const base = (...c) => webSide(panel(group('Status', STATUS), group('Region', REGION)), ...c)
const chips = (...t) => div('display:flex;flex-wrap:wrap;gap:9px;align-items:center', ...t.map((x) => chip(x)), link('Clear all'))
const url = (t) => div('background:#eceff2;border-radius:20px;padding:9px 18px;font-size:17px;color:#434b54;white-space:nowrap', t)
const miniRows = (...t) => layer('left:14px;right:14px;top:14px;display:flex;flex-direction:column;gap:9px;font-size:16px', ...t)
const sheet = (h, ...c) => layer('inset:-82px 0 0;background:rgba(15,23,32,.52);z-index:2') + layer(`left:0;right:0;bottom:0;height:${h}px;background:#fff;border-radius:24px 24px 0 0;z-index:3;padding:18px 24px 22px;display:flex;flex-direction:column;gap:6px`, '<i style="width:54px;height:5px;border-radius:3px;background:#c5ccd3;align-self:center"></i>', ...c)

export default {
  // Content
  'Sắp bộ lọc theo mức độ hay dùng.': webSide(panel(group('Status', STATUS), group('Region', REGION), group('Currency', [], false), group('Sales tax', [], false)), ...results(3), tag('Most-used filters come first')),
  'Hiện số kết quả cạnh mỗi lựa chọn.': webSide(panel(group('Status', STATUS), group('Region', REGION), outline('right:7px;top:92px;width:42px;height:108px'), outline('right:7px;top:251px;width:42px;height:108px')), ...results()),
  'Hiện bộ lọc đang bật thành chip có thể xoá, kèm Clear all.': webSide(panel(group('Status', STATUS), group('Region', ['*Asia|3', ...REGION.slice(1)])), h1('Orders'), chips('Due', 'Asia'), small('3 orders'), ...list(3)),
  'Hiện bộ lọc trả về 0 kết quả mà không đánh dấu.': webSide(panel(group('Status', ['Due', 'Paid', '*Archived', 'On hold'])), h1('Orders'), small('0 orders'), gap(60), center(icon('search', 46, '#8a94a0'), h2('No orders')), problem('Why offer it if it’s empty?')),
  'Đặt tên bộ lọc khó hiểu.': webSide(panel(group('Lifecycle stage', ['Pre-settled', '*Net-open', 'Post-cycle']), group('Cohort', ['Seg A', 'Seg B-2'])), ...results(3), problem('I just want unpaid orders.')),
  'Reset bộ lọc khi người dùng chuyển trang hoặc sắp xếp.': crop(h1('Orders'), minis(mini('Page 1', { h: 290 }, miniRows(chip('Due'), ...['1041', '1036', '1029', '1024'].map((n) => between(`Order ${n}`, badge('Due', 'warn'))))), mini('Page 2', { h: 290 }, miniRows('<span style="border:2px dashed #c5ccd3;border-radius:8px;height:38px;color:#5a626b;display:flex;align-items:center;padding:0 10px">No filters</span>', ...[['1032', 'Paid', 'ok'], ['1031', 'Late', 'bad'], ['1030', 'Paid', 'ok'], ['1028', 'Paid', 'ok']].map(([n, s, k]) => between(`Order ${n}`, badge(s, k)))))), problem('I went to page 2 and lost my filter.')),

  // Accessibility
  'Gom các lựa chọn trong `fieldset` có `legend`.': crop(h1('Filters'), div('border:2.5px dashed #7427c4;border-radius:14px;padding:26px 18px 14px;position:relative;margin-top:12px', '<span class="tag" style="position:absolute;top:-17px;left:14px">&lt;fieldset&gt;</span>', '<b style="font-size:20px">Status</b> <span class="tag" style="margin-left:10px">&lt;legend&gt;</span>', gap(8), ...STATUS.map((o) => option(o, { style: 'height:42px;font-size:19px' }))), speech('Status, group. Due, checkbox, ticked')),
  'Thông báo số kết quả sau khi thay đổi.': webSide(panel(group('Status', STATUS), group('Region', REGION)), h1('Orders'), small('12 orders'), tag('aria-live="polite"'), speech('12 orders found'), ...list(2)),
  'Hỗ trợ đầy đủ bàn phím.': webSide(panel(group('Status', [option('*Due|12', { style: 'outline:3px solid #006eee;outline-offset:3px;border-radius:5px' }), ...STATUS.slice(1)]), group('Region', REGION)), h1('Orders'), small('12 orders'), keys('Tab', '-Next filter'), keys('Space', '-Tick or untick'), keys('Enter', '-Open or close a group'), ...list(1)),
  'Chuyển focus khi kết quả cập nhật.': webSide(panel(group('Status', STATUS), group('Region', REGION), layer('left:9px;top:92px;width:207px;height:36px;border:2.5px dashed #a3abb3;border-radius:6px')), '<div class="h1 ring" style="align-self:flex-start;border-radius:4px">Orders</div>', small('12 orders'), ...list(3), problem('I was still picking filters.')),
  'Chỉ dùng màu để thể hiện bộ lọc đã chọn.': webSide(panel(group('Status', ['Due', 'Paid', 'Late'].map((t, i) => `<div style="height:36px;font-size:18px;display:flex;align-items:center;color:${i === 1 ? '#2f6f5e' : '#5a626b'}">${t}</div>`)), group('Region', ['Asia', 'Europe', 'Americas'].map((t, i) => `<div style="height:36px;font-size:18px;display:flex;align-items:center;color:${i === 0 ? '#2f6f5e' : '#5a626b'}">${t}</div>`))), ...results(3, '38 orders').map((x) => x.replace(/<span class="badge.*?<\/span>/, '')), problem('Which filters are on?')),

  // Visual design
  'Nhóm có thể thu gọn, tiêu đề rõ ràng.': webSide(panel(group('Status', STATUS), group('Region', [], false), group('Total', [], false), group('Date', [], false)), ...results()),
  'Trạng thái loading khi kết quả đang cập nhật.': webSide(panel(group('Status', STATUS), group('Region', ['*Asia|38', ...REGION.slice(1)])), h1('Orders'), row(spinner(24), small('Updating orders…')), lines(70, 40), gap(4), lines(62, 46), gap(4), lines(75, 36), gap(4), lines(58, 42)),
  'Mặc định mở hết mọi bộ lọc.': webSide(panel(...[['Status', ['Due', 'Paid', 'Late']], ['Region', ['Asia', 'Europe', 'Americas']], ['Currency', ['USD', 'EUR', 'VND']], ['Carrier', ['DHL', 'UPS']]].map(([t, o]) => group(t, o.map((x) => option(x, { style: 'height:28px;font-size:15px' }))))).replace('padding:16px 16px', 'padding:10px 16px'), ...results(3), problem('The list never ends.')),
  'Nhồi panel bằng các bộ lọc ít dùng.': webSide(panel(...['Fax number', 'Box color', 'Tax code', 'Printer', 'Paper size', 'Time zone', 'Import ID', 'Old status', 'Status'].map((t) => group(t, [], false))).replaceAll('padding:9px 0', 'padding:6px 0'), ...results(3), problem('“Status” is way down<br>at the bottom.')),

  // Behavior
  'Trên desktop, áp dụng bộ lọc ngay.': webSide(panel(group('Status', STATUS), group('Region', REGION), cursor(26, 104)), ...results(3), tag('Updates as soon as you tick')),
  'Trên mobile, dùng nút Apply trong filter sheet.': app(phoneBar(), ...results(2), sheet(440, between('<b style="font-size:24px">Filters</b>', link('Clear all')), group('Status', STATUS), group('Region', [], false), '<span style="flex:1"></span>', btn('Show 12 orders'))),
  'Lưu bộ lọc trên URL để chia sẻ được.': crop(url('oxu.com/orders<b style="color:#7427c4">?status=due&amp;region=asia</b>'), h1('Orders'), chips('Due', 'Asia'), small('3 orders'), ...list(3), tag('Send the link, share the same view')),
  'Trộn kiểu áp dụng ngay và kiểu bấm Apply trong cùng một panel.': webSide(panel(group('Status', STATUS), gap(8), tag('Applies now'), group('Region', ['*Asia|38', 'Europe|52']), btn('Apply', 'primary', 'sm').replace('class="btn', 'style="margin:12px 0" class="btn'), tag('Needs Apply')), ...results(3), problem('Did my region filter work or not?')),
  'Mất bộ lọc khi người dùng quay lại.': crop(h1('Orders'), row(`<span class="btn outline sm">${icon('arrow', 20).replace('class="i"', 'class="i" style="transform:scaleX(-1)"')}Back</span>`, small('from Order 1041')), small('112 orders, no filters'), orders({ n: 4 }), problem('I had filtered this down to 12.')),

  // Layout & positioning
  'Desktop đặt panel bên trái.': webSide(panel(group('Status', STATUS), group('Region', REGION), outline('left:5px;right:5px;top:6px;height:390px')), ...results()),
  'Mobile mở bộ lọc trong bottom sheet hoặc toàn màn hình.': app(phoneBar(), ...results(2), sheet(476, between('<b style="font-size:24px">Filters</b>', icon('x', 26)), group('Status', STATUS), group('Region', REGION), '<span style="flex:1"></span>', btn('Show 12 orders'))),
  'Để panel đẩy kết quả xuống dưới màn hình đầu. Ẩn bộ lọc đang bật trên mobile.': app(phoneBar(), h1('Orders'), div('margin-top:-6px', group('Region', REGION.slice(0, 2)), group('Carrier', ['DHL|60', 'UPS|52']), group('Status', [], false)), problem('Where are my orders?<br>And is a filter on?'), h2('12 orders')),
}
