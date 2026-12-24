import {
  avatar, badge, between, browser, btn, card, center, code, crop, cursor, div, h1, h2, icon, keycap, keys, lines, link, menu, p, phone, problem, push, row, search, silence, small, speech, stack, tag,
} from '../kit.mjs'

const x = icon('x', 22, '#5a626b')
const res = (t, meta) => div('border-bottom:1px solid #e3e6ea;padding-bottom:12px', `<b>${t}</b>`, small(meta))
const recent = (t, ic = 'clock') => div('display:flex;gap:12px;align-items:center;padding:8px 13px', icon(ic, 22, '#66717d'), t)
const panel = (...c) => `<div class="menu">${c.join('')}</div>`
const head = (t) => div('font-size:16px;font-weight:600;color:#5a626b;padding:7px 13px 3px', t)
const opt = (html, hl) => `<div class="opt ${hl ? 'hl' : ''}"><span>${html}</span></div>`
const spinner = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke-width="3"><circle cx="12" cy="12" r="9" stroke="#dbe0e5"/><path d="M12 3a9 9 0 019 9" stroke="#006eee" stroke-linecap="round"/></svg>'
const topbar = (mid, right = avatar('JM', 42)) => div('display:flex;align-items:center;gap:18px;margin:-30px -36px 0;padding:14px 24px;border-bottom:1px solid #e3e6ea', '<b style="font-size:22px">OXU</b>', div('flex:1', mid), right)
const filters = (...f) => div('display:flex;gap:10px', ...f.map((t) => badge(t, 'blue')))

export default {
  // Content
  'Placeholder có ví dụ rõ ràng, như "Search orders, customers…".': crop(h1('Orders'), search('Search orders, customers…', { ghost: true }), div('height:6px'), res('Order 1042', 'Acme · $420'), res('Order 1041', 'Globex · $96')),
  'Hiện tìm kiếm gần đây và gợi ý khi ô trống.': crop(h1('Search'), search('', { state: 'focus' }), panel(head('Recent'), recent('Acme invoices'), recent('Order 1042'), head('Suggested'), recent('Unpaid orders', 'star'), recent('New customers', 'star'))),
  'Thông báo không có kết quả kèm bước tiếp theo.': crop(h1('Orders'), search('acmee', { right: x }), center(div('height:6px'), icon('search', 54, '#8a94a0'), h2('No results for “acmee”'), p('Check the spelling, or try <b>acme</b>.')), btn('Clear search', 'outline')),
  'Dùng placeholder làm nhãn duy nhất.': crop(search('10', { state: 'focus' }), div('height:4px'), search('jane', {}), div('height:4px'), search('2027', {}), problem('Which box was for customers?')),
  'Hiện màn hình trống khi không có kết quả.': crop(h1('Orders'), search('acmee', { right: x }), div('height:210px'), problem('Is it broken, or is there nothing here?')),
  'Xoá từ khoá sau khi kết quả tải xong.': crop(h1('Orders'), search('Search', { ghost: true }), small('38 results'), res('Order 1042', 'Acme · $420'), res('Order 1038', 'Acme · $75'), problem('What did I search for?')),

  // Accessibility
  'Dùng `role="search"` và input có nhãn.': crop(h1('Orders'), `<div style="border:2.5px dashed #7427c4;border-radius:14px;padding:28px 18px 20px;position:relative;margin-top:14px;display:flex;flex-direction:column;gap:9px"><span class="tag" style="position:absolute;top:-17px;left:14px">role="search"</span><b style="font-size:18px">Search orders</b>${search('')}</div>`, speech('Search orders, search field')),
  'Hỗ trợ phím mũi tên trong danh sách gợi ý và Esc để đóng.': crop(h1('Search'), search('inv', { state: 'focus' }), panel(opt('Invoices'), opt('Invite people', true), opt('Inventory')), keys('↑', '↓', '-Move'), keys('Enter', '-Open', 'Esc', '-Close')),
  'Thông báo số lượng kết quả.': crop(h1('Orders'), search('acme', { right: x }), small('12 results'), tag('aria-live="polite"'), speech('12 results for acme'), res('Order 1042', 'Acme · $420')),
  'Bỏ trạng thái focus.': crop(h1('Orders'), search(''), code('input:focus { outline: none }'), div('display:flex;gap:12px;align-items:center', keycap('Tab'), keycap('Tab')), problem('Where is my keyboard now?')),
  'Chuyển focus đi chỗ khác khi người dùng đang gõ.': crop(h1('Orders'), search('ac'), div('border:3px solid #006eee;border-radius:10px;padding:14px;box-shadow:0 0 0 4px #cfe3fc', '<b>Order 1042</b>', small('Acme · $420')), res('Order 1041', 'Globex · $96'), problem('I was still typing “acme”.')),
  'Nút tìm chỉ có icon mà không có tên truy cập được.': crop(h1('Orders'), div('display:flex;gap:12px', div('flex:1', search('acme').replace(/<svg class="i".*?<\/svg>/, '')), `<span class="btn primary ring" style="width:58px;padding:0">${icon('search', 26, '#fff')}</span>`), code('<button><svg/></button>'), speech('Button'), problem('A button that does what?')),

  // Visual design
  'Có icon tìm kiếm và nút xoá (×).': crop(h1('Orders'), div('height:4px'), search('acme', { state: 'focus', right: x }), div('height:6px'), res('Order 1042', 'Acme · $420'), res('Order 1038', 'Acme · $75')),
  'Làm nổi phần chữ khớp trong gợi ý.': crop(h1('Search'), search('acm', { state: 'focus', right: x }), panel(...['<mark>Acm</mark>e Inc.', '<mark>Acm</mark>e Hanoi', 'Invoice from <mark>Acm</mark>e', 'Order 1042 · <mark>Acm</mark>e'].map((t) => opt(t.replace('<mark>', '<mark style="background:#fff0b3;font-weight:700">'))))),
  'Trạng thái loading khi kết quả chậm.': crop(h1('Orders'), search('acme', { right: spinner }), small('Searching…'), lines(60, 35), div('height:6px'), lines(70, 40), div('height:6px'), lines(55, 30)),
  'Ô quá hẹp so với từ khoá thường gặp.': browser(topbar(''), between(h2('Orders'), div('width:150px', search('<span style="display:block;width:74px;overflow:hidden">acme invoices april</span>'))), div('height:10px'), lines(95, 88, 92), div('height:10px'), problem('I can’t see what I typed.')),
  'Nhồi quá nhiều icon hoặc badge vào ô.': crop(h1('Orders'), `<div class="input" style="gap:8px;padding:0 10px">${icon('search', 22)}${badge('NEW', 'bad')}${badge('AI', 'blue')}<span style="flex:1;overflow:hidden">ac</span>${['mic', 'image', 'star', 'filter', 'clock', 'gear', 'x'].map((n) => icon(n, 22, '#5a626b')).join('')}</div>`, div('height:20px'), problem('There’s hardly any room to type.')),

  // Behavior
  'Debounce tìm kiếm trực tiếp (khoảng 300ms).': crop(
    h1('Orders'), search('acme', { state: 'focus' }), div('display:flex;gap:9px;align-items:center;margin-top:6px', ...['a', 'c', 'm', 'e'].map((k) => keycap(k)), div('flex:1;height:3px;background:#7427c4'), '<span class="tag">300ms</span>', icon('search', 30, '#006eee')), card('<b>1 search sent</b>', small('It waits until you stop typing.')), res('Order 1042', 'Acme · $420')),
  'Enter để tìm.': crop(h1('Orders'), search('acme', { state: 'focus', right: keycap('↵') }), keys('Enter ↵', '-Search for “acme”'), div('height:4px'), res('Order 1042', 'Acme · $420'), res('Order 1038', 'Acme · $75')),
  'Giữ bộ lọc và từ khoá khi người dùng quay lại.': crop(div('display:flex;gap:10px;align-items:center;color:#006eee;font-weight:600', '‹ Back to results'), search('acme', { right: x }), filters('Unpaid ×', 'April ×'), small('4 results'), res('Order 1042', 'Acme · Unpaid'), res('Order 1038', 'Acme · Unpaid')),
  'Tìm sau mỗi lần gõ phím mà không debounce.': crop(h1('Orders'), search('acme', { state: 'focus' }), stack(8, ...['a', 'ac', 'acm', 'acme'].map((q) => div('display:flex;justify-content:space-between;font:600 17px ui-monospace,Menlo,monospace;background:#fde8e8;color:#b91c1c;border-radius:8px;padding:9px 14px', `GET /search?q=${q}`, spinner))), problem('Four requests for one word,<br>and the list keeps jumping.')),
  'Reset bộ lọc khi từ khoá thay đổi.': crop(h1('Orders'), search('globex', { state: 'focus' }), div('display:flex;gap:10px', ...['Unpaid', 'April'].map((t) => `<span class="badge" style="text-decoration:line-through;color:#8a94a0">${t}</span>`)), small('1,284 results'), res('Order 0007', 'Globex · Paid · 2019'), problem('Where did my filters go?')),

  // Layout & positioning
  'Tìm kiếm toàn cục đặt ở header.': browser(topbar(div('outline:2.5px dashed #7427c4;outline-offset:4px;border-radius:10px', search('Search OXU…', { ghost: true }))), h2('Dashboard'), lines(95, 88, 92), div('height:8px'), lines(80, 90, 60)),
  'Tìm trong phạm vi đặt ngay trên danh sách được lọc.': browser(topbar(''), h2('Orders'), search('Search in orders', { ghost: true }), res('Order 1042', 'Acme · $420'), res('Order 1041', 'Globex · $96'), res('Order 1040', 'Initech · $310')),
  'Mở màn hình tìm kiếm toàn màn hình trên mobile.': phone(div('display:flex;gap:12px;align-items:center', div('flex:1', search('ac', { state: 'focus' })), link('Cancel')), head('Suggestions').replace('padding:7px 13px 3px', 'padding:4px 0 0'), ...['Acme Inc.', 'Acme Hanoi', 'Account settings', 'Active orders'].map((t) => div('display:flex;gap:12px;align-items:center;border-bottom:1px solid #e3e6ea;padding-bottom:16px', icon('search', 22, '#8a94a0'), t))),
  'Giấu tìm kiếm toàn cục sau nhiều lần bấm.': browser(topbar('', icon('more', 32)), `<div style="position:absolute;right:28px;top:66px;width:330px;border:1.5px solid #dbe0e5;border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.16);background:#fff;padding:10px">${['More', '&nbsp;&nbsp;› Tools', '&nbsp;&nbsp;&nbsp;&nbsp;› Utilities', '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;› Search'].map((t, i) => `<div class="opt ${i === 3 ? 'hl' : ''}">${t}</div>`).join('')}</div>`, lines(35, 30, 33), push(), problem('Four clicks before I can search.')),
  'Đổi vị trí ô tìm giữa các breakpoint mà không có lý do.': browser(
    div('display:flex;gap:18px;align-items:flex-end;justify-content:center;padding-top:10px', ...[['Desktop', 230, 'left:12px;top:12px;width:110px'], ['Tablet', 150, 'right:12px;bottom:60px;width:84px'], ['Phone', 104, 'left:12px;right:12px;bottom:14px']].map(([t, w, pos]) => stack(10, `<div style="width:${w}px;height:260px;border:3px solid #8e9ba8;border-radius:14px;position:relative;background:#f8fafc"><div style="position:absolute;${pos};height:32px;border-radius:7px;background:#fff;border:2.5px solid #dc2626;display:flex;align-items:center;padding-left:7px">${icon('search', 17, '#dc2626')}</div></div>`, `<b style="font-size:18px;text-align:center">${t}</b>`))), problem('It’s in a new place on every device.')),
}
