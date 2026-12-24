import { between, code, cursor, div, h1, icon, keycap, keys, lines, problem, row, small, speech, tag } from '../kit.mjs'
import { app, entries, layer, mega, outline, phoneBar, row2, siteBar, tagAt, tap, trigger, web } from '../nav.mjs'

const gap = (h) => div(`height:${h}px`)
const bar = (open = true, cls = '') => siteBar(trigger('Products', open, cls), trigger('Solutions'), '<span>Pricing</span>')
const SALES = ['Sales', 'Orders', 'Customers', 'Quotes']
const MONEY = ['Finance', 'Invoices', 'Payments', 'Taxes']
const HELP = ['Support', 'Tickets', 'Live chat', 'Guides']
const TEAM = ['Team', 'Members', 'Roles', 'Time off']
const COLS = [SALES, MONEY, HELP, TEAM]
const under = (h, ...c) => [gap(h), ...c]
const ring = (t) => `<span style="outline:3px solid #006eee;outline-offset:5px;border-radius:4px">${t}</span>`
const num = (t, n) => `${t}<span style="margin-left:9px;background:#7427c4;color:#fff;border-radius:50%;width:25px;height:25px;font-size:14px;font-weight:700;display:inline-flex;align-items:center;justify-content:center">${n}</span>`
const mark = (t) => `<b style="color:#0058c2;background:#e8f2ff;border-radius:6px;padding:4px 8px;margin-left:-8px">${t}</b>`
const page = (t = 'Welcome back, Jane') => [h1(t), lines(92, 70)]
const guide = (style) => layer(`border-left:3px dashed #7427c4;z-index:6;${style}`)
const groups = (open, h = 58) => ['Products', 'Solutions', 'Pricing', 'Help'].map((t) => {
  const on = t === open
  return `<div style="height:${h}px;flex:none;display:flex;justify-content:space-between;align-items:center;font-size:21px;font-weight:600;border-bottom:1.5px solid #e3e6ea;padding:0 4px">${t}${t === 'Products' || t === 'Solutions' ? `<span style="display:inline-flex;${on ? 'transform:rotate(180deg)' : ''}">${icon('down', 22)}</span>` : ''}</div>${on ? div('padding:4px 0 8px', entries(['>Sales', '>Finance', '>Support'], { h: 48, size: 20 })) : ''}`
}).join('')
const menuPage = (body, ...rest) => app(phoneBar('x', 'Menu'), div('margin-top:-8px;display:flex;flex-direction:column', body), ...rest)

export default {
  // Content
  'Nhóm link theo danh mục kinh doanh rõ ràng.': web(bar(), mega([SALES, MONEY, HELP]), ...under(200, ...page())),
  'Panel có 3–5 cột.': web(bar(), mega(COLS), ...under(200, tag('4 columns'), ...page())),
  'Nhãn ngắn gọn, khớp với tiêu đề trang.': web(bar(), mega([SALES, ['Finance', mark('Invoices'), 'Payments', 'Taxes'], HELP]), ...under(196, div('align-self:flex-start;outline:2.5px dashed #7427c4;outline-offset:9px;border-radius:6px', h1('Invoices')), row2('Invoice 0424', 'Acme · $420'), tag('Same word in the menu and on the page'))),
  'Dùng danh sách link không sắp xếp.': web(bar(), layer('left:0;right:0;top:0;background:#fff;border-bottom:1.5px solid #dbe0e5;box-shadow:0 14px 28px rgba(0,0,0,.14);padding:22px 28px;display:flex;flex-wrap:wrap;gap:12px 20px;font-size:18px;color:#3f444a;z-index:4', ...['Taxes', 'Live chat', 'Orders', 'Roles', 'Invoices', 'Guides', 'Time off', 'Quotes', 'Members', 'Refunds', 'Tickets', 'Partners', 'Payments', 'API', 'Customers', 'Exports', 'Careers', 'Brand', 'Webhooks', 'Status', 'Coupons', 'Events'].map((t) => `<span>${t}</span>`)), ...under(210, problem('Where do I even start looking?'))),
  'Gọi tên danh mục khác nhau giữa menu và trang.': web(bar(), mega([SALES, ['Finance', mark('Invoices'), 'Payments', 'Taxes'], HELP]), ...under(196, h1('Billing documents'), row2('Doc 0424', 'Acme · $420'), problem('I clicked “Invoices”. Is this the right page?'))),
  'Nhồi quá nhiều link vào mỗi cột.': web(bar(), mega([['Sales', 'Orders', 'Drafts', 'Customers', 'Segments', 'Quotes', 'Coupons', 'Refunds', 'Returns', 'Carts', 'Leads', 'Deals', 'Goals'], ['Finance', 'Invoices', 'Credits', 'Payments', 'Payouts', 'Taxes', 'Fees', 'Budgets', 'Assets', 'Loans', 'Banks', 'Cards', 'Audits'], ['Support', 'Tickets', 'Queues', 'Live chat', 'Macros', 'Guides', 'Videos', 'Forum', 'Status', 'SLAs', 'Surveys', 'Bots', 'Calls'], ['Team', 'Members', 'Groups', 'Roles', 'Rights', 'Time off', 'Shifts', 'Payroll', 'Hiring', 'Reviews', 'Courses', 'Events', 'Perks']], { size: 16, line: 26 }), ...under(382, problem('48 links. I give up.'))),

  // Accessibility
  'Đặt ARIA state trên nút kích hoạt.': web(bar(true, 'ring'), mega([SALES, MONEY, HELP]), ...under(196, code('<button aria-expanded="true"', '        aria-controls="products">'), speech('Products, button, expanded'))),
  'Hỗ trợ điều hướng bằng bàn phím và đóng bằng Escape.': web(bar(), mega([['Sales', 'Orders', ring('Customers'), 'Quotes'], MONEY, HELP]), ...under(206, keys('Enter', '-Open', 'Tab', '-Next link'), keys('Esc', '-Close, and go back to “Products”'))),
  'Mọi link đều tới được bằng Tab.': web(bar(), mega([['Sales', num('Orders', 1), num('Customers', 2), num('Quotes', 3)], ['Finance', num('Invoices', 4), num('Payments', 5), num('Taxes', 6)], ['Support', num('Tickets', 7), num('Live chat', 8), num('Guides', 9)]]), ...under(206, row(keycap('Tab'), small('Goes through every link, in reading order')))),
  'Chỉ mở được bằng hover.': web(bar(false, 'ring'), h1('Welcome back, Jane'), lines(92, 70), code('.products:hover .panel { display: block }'), row(keycap('Enter', true), keycap('Space', true)), problem('I press Enter. The menu won’t open.')),
  'Giữ chặt focus trong panel.': web(bar(), mega([SALES, MONEY, ['Support', 'Tickets', 'Live chat', ring('Guides')]]), ...under(206, row(keycap('Tab', true), keycap('Shift Tab', true), keycap('Esc', true)), problem('I can’t get out of this menu.'))),
  'Cho focus vào tiêu đề danh mục tĩnh.': web(bar(), mega([SALES, [ring('Finance'), 'Invoices', 'Payments', 'Taxes'], HELP]), ...under(206, code('<h3 tabindex="0">Finance</h3>'), speech('Finance, heading level 3'), problem('It’s not a link. Why stop here?'))),

  // Visual design
  'Thứ bậc và khoảng cách rõ ràng.': web(bar(), mega([SALES, MONEY, HELP], { size: 19, line: 44, gap: 34, headStyle: 'font-size:22px;padding-bottom:9px;border-bottom:2px solid #0b0c0e;' }), ...under(230, tag('Bold headings, even spacing'), lines(92, 70))),
  'Tách panel bằng viền hoặc bóng nhẹ.': web(bar(), mega([SALES, MONEY, HELP], { style: 'left:24px;right:24px;top:0' }), ...page(), lines(94, 90, 86), ...under(66, tag('Thin border, soft shadow'), lines(92, 88, 70))),
  'Độ rộng các cột nhất quán.': web(bar(), mega([SALES, MONEY, HELP], { style: 'left:0;right:0;top:0;padding-bottom:62px', extra: [24, 218, 412].map((l) => layer(`left:${l}px;bottom:20px;width:174px;height:28px;border:solid #7427c4;border-width:0 2.5px;background:linear-gradient(#7427c4,#7427c4) center/100% 2.5px no-repeat;display:flex;justify-content:center`, '<span class="tag" style="align-self:center">180px</span>')).join('') }), ...under(230, ...page())),
  'Panel cao hơn viewport.': web(bar(), mega([['Sales', 'Orders', 'Customers', 'Quotes', 'Coupons', 'Refunds', 'Returns', 'Leads', 'Deals'], ['Finance', 'Invoices', 'Payments', 'Taxes', 'Payouts', 'Budgets', 'Assets', 'Banks', 'Cards'], ['']], { line: 62, style: 'left:0;right:0;top:0;height:492px;overflow:hidden' }), layer('left:400px;right:24px;top:220px;z-index:6', problem('The last links are below my screen.'))),
  'Chữ quá nhỏ.': web(bar(), mega(COLS, { size: 10, line: 19 }), ...under(100, tag('10px text'), ...page(), problem('I have to lean in to read this.'))),
  'Panel tách rời khỏi nút kích hoạt.': web(bar(), h1('Welcome back, Jane'), lines(92, 70, 88), mega([MONEY, HELP], { style: 'left:300px;right:20px;top:200px;border-top:1.5px solid #dbe0e5;border-radius:12px' }), layer('left:34px;top:270px;width:240px', problem('Which button opened this?'))),

  // Mobile & touch
  'Dùng accordion hoặc danh sách xếp chồng trên mobile.': menuPage(groups('Products')),
  'Chạm để mở, không dùng hover.': menuPage(groups('Products'), tap(334, 12, 64), tagAt('left:170px;top:29px', 'Tap to open')),
  'Vùng chạm tối thiểu 44×44px.': menuPage(groups('', 74), outline('left:14px;right:14px;top:18px;height:66px'), tagAt('left:150px;top:36px', '44px tall or more')),
  'Layout nhiều cột trên màn hình hẹp.': app(phoneBar('x', 'Menu'), mega(COLS, { style: 'left:0;width:560px;top:0;border-radius:0', size: 17 }).replace('position:absolute;', 'position:absolute;clip-path:inset(0 155px -30px 0);').replace('<div', '<div data-bleed'), ...under(200, problem('I can’t see the last column.'))),
  'Dựa vào hover trên mobile.': menuPage(groups('', 58), tap(334, 12, 64), code('.item:hover ul', '  { display: block }'), problem('I tap “Products”. Nothing opens.')),
  'Giấu lối vào sau thao tác cử chỉ phức tạp.': app(phoneBar('', 'OXU'), ...page('Welcome'), tap(70, 236, 62), tap(150, 206, 62), tap(230, 232, 62), layer('left:166px;top:276px;z-index:7;transform:rotate(90deg)', icon('arrow', 64, '#7427c4')), gap(216), tag('Swipe down with 3 fingers'), problem('Nobody told me about that.')),

  // Layout & positioning
  'Panel đặt ngay dưới thanh điều hướng, không có khe hở.': web(bar(), mega([SALES, MONEY, HELP]), layer('left:0;right:0;top:-2px;border-top:3px dashed #7427c4;z-index:6'), tagAt('right:74px;top:-15px', '0px gap'), ...under(200, ...page())),
  'Định vị absolute hoặc fixed theo container điều hướng.': web(bar(), mega([SALES, MONEY, HELP], { style: 'left:0;right:0;top:0' }), ...under(200, code('nav    { position: relative }', '.panel { position: absolute; top: 100% }')), lines(92, 70)),
  'Căn theo mép thanh điều hướng, giữ đường di chuột rõ ràng.': web(bar(), mega([SALES, MONEY, HELP], { style: 'left:24px;right:24px;top:0' }), guide('left:19px;top:-62px;height:270px'), guide('right:19px;top:-62px;height:270px'), cursor(150, 74), layer('left:140px;top:-22px;height:98px;border-left:4px dotted #0b0c0e;z-index:6;transform:rotate(-6deg)'), ...under(208, tag('Lines up with both edges of the bar'), lines(92, 70))),
  'Để panel tràn ra ngoài màn hình (hãy cho cuộn khi cần).': web(siteBar('<span>Pricing</span>', trigger('Solutions'), trigger('Products', true)), mega(COLS, { style: 'left:270px;width:560px;top:0' }).replace('position:absolute;', 'position:absolute;clip-path:inset(0 218px -40px -40px);').replace('<div', '<div data-bleed'), ...under(210, problem('I can’t reach Support or Team.'))),
  'Để khe hở giữa nút kích hoạt và panel.': web(bar(), mega([SALES, MONEY, HELP], { style: 'left:0;right:0;top:64px;border-top:1.5px solid #dbe0e5;border-radius:12px' }), layer('left:0;right:0;top:0;height:64px;background:repeating-linear-gradient(45deg,#fde8e8 0 9px,#fff 9px 18px)'), cursor(140, 14), ...under(268, problem('The menu closes before I reach it.'))),
}
