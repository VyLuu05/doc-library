import { badge, between, btn, center, crop, cursor, div, h1, icon, keys, lines, problem, progress, small, speech, tag } from '../kit.mjs'
import { app, layer, mini, minis, phoneBar, row2, scrollbar, siteBar, spinner, tagAt, web } from '../nav.mjs'

const gap = (h) => div(`height:${h}px`)
const DATA = [['Order 1042', 'Acme · $420'], ['Order 1041', 'Globex · $96'], ['Order 1040', 'Initech · $75'], ['Order 1039', 'Umbrella · $210'], ['Order 1038', 'Acme · $75'], ['Order 1037', 'Hooli · $130']]
const o = (i, right = '', style = '') => row2(...DATA[i], right, style)
const isNew = badge('New', 'ok')
const more = (t = 'Load more', cls = '') => btn(t, 'outline', cls)
const loading = (t = 'Loading…') => btn(`${spinner()}${t}`, 'outline')
const skeleton = (a, b) => div('border-bottom:1.5px solid #e3e6ea;padding:4px 4px 16px', lines(a, b))
const product = (t, price) => div('border:1.5px solid #dbe0e5;border-radius:11px;padding:10px', div('height:74px;border-radius:7px;background:#e8f2ff;display:flex;align-items:center;justify-content:center', icon('box', 32, '#7fa9d8')), `<b style="font-size:17px;display:block;margin-top:7px">${t}</b><span style="font-size:16px;color:#5a626b">${price}</span>`)
const bar = siteBar('Shop', 'Orders', 'Help')
const miniRows = (from, n, top = 14, fresh = -1) => layer(`left:14px;right:22px;top:${top}px`, ...Array.from({ length: n }, (_, i) => `<div style="height:44px;border-bottom:1.5px solid #e3e6ea;display:flex;align-items:center;font-size:16px;${from - i === fresh ? 'background:#e8f2ff;font-weight:600;' : ''}padding:0 8px">Order ${from - i}</div>`))
const clear = 'Phản hồi loading rõ ràng.'

export default {
  // Content
  'Báo hiệu rõ là còn nội dung.': crop(h1('Orders'), o(0), o(1), o(2), center(small('Showing 10 of 128 orders')), div('margin-top:-12px', progress(8)), more()),
  'Dùng nhãn trực tiếp: Load more, Show more hoặc See more results.': crop(h1('Orders'), o(0), gap(2), more('Load more'), more('Show more'), more('See more results'), small('Each label says what you get.')),
  'Chuyển cảnh khi tải mượt mà.': crop(h1('Orders'), o(0), o(1), o(2, '', 'opacity:.75'), o(3, '', 'opacity:.45'), o(4, '', 'opacity:.2'), tag('New rows fade in, 200ms')),
  'Dùng nhãn mơ hồ như Click here.': crop(h1('Orders'), o(0), o(1), o(2), more('Click here'), problem('What happens if I do?')),
  'Tải quá nhiều mục trong một đợt.': crop(h1('Orders'), div('display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px 14px;font-size:13px;color:#5a626b', ...Array.from({ length: 36 }, (_, i) => `<span style="border-bottom:1px solid #e3e6ea">Order ${1042 - i}</span>`)), btn(`${spinner()}Loading 500 more…`, 'outline'), problem('My phone froze.')),
  'Để layout bị xáo trộn khi nội dung được tải.': crop(h1('Orders'), o(0), div('margin-left:90px;width:400px', o(1)), div('display:flex;gap:14px;margin-top:-6px', div('width:210px', o(2)), div('width:180px;margin-top:34px', o(3))), div('margin:-14px 0 0 -14px;width:330px', o(4)), problem('Everything moved while I was reading.')),

  // Accessibility
  'Hỗ trợ bàn phím với Tab và Enter.': crop(h1('Orders'), o(0), o(1), gap(2), more('Load more', 'ring'), gap(4), keys('Tab', '-Go to the button'), keys('Enter', '-Load 10 more')),
  'Thông báo cập nhật bằng `aria-live`.': crop(h1('Orders'), o(0), o(1), center(small('Showing 20 of 128 orders')), tag('aria-live="polite"'), speech('10 more orders loaded. Showing 20 of 128.'), more()),
  [clear]: [
    crop(h1('Orders'), o(0), o(1), o(2), loading(), tag('aria-busy="true"'), speech('Loading more orders')),
    crop(h1('Orders'), o(0), o(1), skeleton(45, 30), skeleton(52, 26), skeleton(40, 32), loading('Loading 10 more…')),
  ],
  'Chuyển focus tới nội dung vừa tải.': crop(h1('Orders'), o(1), o(2), div('outline:3px solid #006eee;outline-offset:3px;border-radius:6px;padding:10px 8px', between(div('', '<b>Order 1039</b>', small('Umbrella · $210')), isNew)), o(4, isNew), tag('Focus goes to the first new order'), speech('Order 1039, Umbrella, link')),
  'Giữ chặt focus ở nút.': crop(h1('Orders'), o(2), o(3, isNew), o(4, isNew), o(5, isNew), more('Load more', 'ring'), gap(1), problem('I have to go back up 10 rows by keyboard.')),
  'Dùng infinite scroll mà không có Load more dự phòng.': web(bar, h1('Orders'), o(0), o(1), o(2), center(spinner(36)), problem('The footer runs away each time I get close.'), layer('left:0;right:0;bottom:0;height:44px;background:#e9edf2;display:flex;align-items:center;justify-content:center;gap:26px;font-size:16px;color:#5a626b;border-top:1.5px solid #dbe0e5', '<span>Contact</span><span>Terms</span>')),
  'Chỉ dựa vào màu.': crop(h1('Orders'), o(0), o(1), o(2), `<div class="btn" style="background:#dbe0e5;color:#434b54">Load more</div>`, problem('It turned grey. Is it loading, or is that all?')),

  // Visual design
  'Đặt Load more dưới nội dung.': crop(h1('Orders'), o(0), o(1), o(2), o(3), gap(2), more()),
  'Khoảng cách và căn chỉnh nhất quán.': crop(h1('Orders'), o(0), o(1), o(2), div('height:32px;margin:-18px 0;position:relative', layer('left:50%;top:0;bottom:0;border-left:3px solid #7427c4'), tagAt('left:calc(50% + 14px);top:0', '24px')), more(), div('height:32px;margin:-18px 0;position:relative', layer('left:50%;top:0;bottom:0;border-left:3px solid #7427c4'), tagAt('left:calc(50% + 14px);top:0', '24px')), div('height:36px;border-top:1.5px solid #e3e6ea;padding-top:12px', small('128 orders in total'))),
  'Nút khó bấm trên mobile.': app(phoneBar(), h1('Orders'), o(0), o(1), o(2), div('display:flex;align-items:center;justify-content:flex-end;gap:12px', tag('30×16px'), '<span style="font-size:13px;color:#006eee;text-decoration:underline">more</span>'), problem('It’s too small for my finger.')),
  'Layout bị nhảy đột ngột.': crop(h1('Orders'), o(0), o(1), div('height:150px;border-radius:12px;background:#fff1d6;display:flex;align-items:center;justify-content:center;font-weight:600;color:#8a4b00;position:relative', 'Try OXU Pro', cursor(300, 80)), more(), problem('An ad jumped in where the button was.')),

  // Layout & positioning
  'Đặt Load more ở các điểm ngắt hợp lý.': web(bar, h1('Chairs'), div('display:grid;grid-template-columns:repeat(3,1fr);gap:14px', product('Oslo', '$190'), product('Hanoi', '$210'), product('Porto', '$160'), product('Lima', '$175'), product('Kyoto', '$240'), product('Bergen', '$150')), between(small('6 of 48 chairs, two full rows'), more('Load more', 'sm'))),
  'Thêm mục mới **sau** nội dung hiện có.': crop(h1('Orders'), o(0), o(1), o(2, isNew), o(3, isNew), o(4, isNew), div('margin-top:-6px', more())),
  'Giữ nguyên vị trí đang xem trong danh sách.': crop(h1('Orders'), minis(mini('Before', { h: 316 }, miniRows(1036, 5, 14, 1034), layer('left:14px;right:22px;top:250px', more('Load more', 'sm').replace('class="btn', 'style="width:100%" class="btn')), scrollbar(66, 30)), mini('After loading 10', { h: 316 }, miniRows(1036, 7, 14, 1034), scrollbar(36, 18))), tag('Order 1034 stays where it was')),
  'Chèn nội dung **phía trên** vùng đang xem.': crop(h1('Orders'), minis(mini('Before', { h: 316 }, miniRows(1036, 6, 14, 1034), scrollbar(66, 30)), mini('After loading 10', { h: 316 }, miniRows(1040, 7, 14, 1034), scrollbar(66, 18))), problem('I was reading order 1034. It got pushed down.')),
  'Tải nội dung ngoài màn hình mà không có xác nhận bằng hình ảnh.': crop(h1('Orders'), o(0), o(1), o(2), div('position:relative', more(), cursor(290, 28)), gap(8), problem('I clicked. Did anything load?')),
}
