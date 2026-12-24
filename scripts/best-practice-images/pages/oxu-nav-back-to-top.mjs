import { between, btn, center, code, crop, cursor, div, field, h1, h2, icon, keycap, keys, lines, p, problem, push, row, small, speech, tag } from '../kit.mjs'
import { app, article, fab, layer, mini, minis, miniText, note, outline, phoneBar, pop, scrollbar, siteBar, tagAt, web } from '../nav.mjs'

const bar = siteBar('Docs', 'Blog', 'Pricing')
const gap = (h) => div(`height:${h}px`)
const more = [h2('What changed'), lines(92, 96, 88, 70), h2('Who gets it'), lines(94, 90)]
const inline = (opts) => fab('', { ...opts, extra: `position:relative;flex:none;${opts?.extra ?? ''}` })
const state = (label, opts, extra = '') => div('width:150px;display:flex;flex-direction:column;align-items:center;gap:16px;position:relative', inline({ size: 76, ...opts }), `<b>${label}</b>`, extra)
const pill = (t) => `<span class="btn primary" style="border-radius:29px;box-shadow:0 6px 16px rgba(0,0,0,.22)">${icon('up', 24)}${t}</span>`
const thumb = 'background:radial-gradient(circle at 100% 100%,rgba(33,116,3,.24) 0 62%,transparent 63%)'

export default {
  // Content
  'Dùng mũi tên lên rõ ràng.': crop(...article('Release notes'), h2('What changed'), lines(92, 96, 88, 70), lines(94, 60), fab('right:56px;bottom:40px', { size: 84 })),
  'Chỉ hiện nút sau khi đã cuộn một đoạn đáng kể. Ẩn nút khi ở gần đầu trang.': crop(h1('Release notes'), gap(2), minis(mini('At the top', {}, miniText(), scrollbar(0)), mini('Two screens down', {}, miniText(150), scrollbar(52), fab('right:26px;bottom:18px', { size: 48 })))),
  'Thêm nhãn truy cập được, như `aria-label="Back to top"`, khi không có chữ.': crop(...article('Release notes'), gap(4), row(inline({ size: 72 }), note('aria-label="Back to top"')), gap(4), speech('Back to top, button')),
  'Luôn hiện nút trên trang ngắn.': web(bar, h1('Contact us'), p('Write to <span class="link">help@oxu.com</span>.<br>We reply within one day.'), gap(120), problem('The whole page already fits.'), fab()),
  'Dùng icon hoặc nhãn mơ hồ.': web(bar, ...article('Release notes'), lines(92, 96, 70), gap(20), problem('Go where?'), layer('right:30px;bottom:28px', '<span class="btn primary" style="border-radius:29px">Go</span>')),
  'Để nút nổi đè lên control khác.': app(phoneBar(), h2('Contact us'), field('Your email', 'jane@acme.com'), field('Message', 'Where is my order?'), div('position:relative', btn('Send message'), fab('right:-4px;top:-4px', { size: 66, bg: '#0b0c0e' })), problem('I tried to send. It jumped to the top.')),
  'Chỉ dựa vào màu để thể hiện trạng thái.': crop(...article('Release notes'), gap(6), row(state('Default'), state('Pressed', { bg: '#0b62c9' }), state('Focused', { bg: '#1c7df0' })), gap(6), problem('They all look the same to me.')),

  // Accessibility
  'Hỗ trợ bàn phím với Enter và Space.': crop(...article('Release notes'), lines(92, 70), gap(6), center(inline({ size: 76, cls: 'ring' })), center(keys('Enter', '-or', 'Space')), center(small('Both go back to the top'))),
  'Độ tương phản màu cao.': crop(...article('Release notes'), gap(10), center(inline({ size: 96, bg: '#0b4a94' }), note('White on dark blue · 8.7:1')), center(small('Easy to see on a light page'))),
  'Có `aria-label` rõ ràng hoặc chữ hiển thị.': crop(h1('Release notes'), lines(95, 60), gap(4), row(inline({ size: 72 }), note('aria-label="Back to top"')), between('<hr>', small('or'), '<hr>'), row(pill('Back to top')), gap(2), speech('Back to top, button')),
  'Giữ focus hợp lý sau khi cuộn.': web(bar, `<div class="h1 ring" style="align-self:flex-start;border-radius:4px">Release notes</div>`, lines(96, 90, 94, 62), gap(2), tag('Focus moves to the page title'), speech('Release notes, heading level 1'), scrollbar(0)),
  'Dùng animation phức tạp hoặc tương tác ẩn.': crop(h1('Release notes'), lines(96, 60), ...[[60, 360, .12], [130, 260, .2], [230, 210, .32], [330, 250, .5]].map(([l, t, o]) => fab(`left:${l}px;top:${t}px`, { size: 70, extra: `opacity:${o};transform:rotate(${l}deg)` })), fab('left:420px;top:330px', { size: 70, extra: 'transform:rotate(24deg)' }), push(), problem('It spins and bounces. It makes me dizzy.'), gap(20)),
  'Đè lên các phần giao diện quan trọng.': app(phoneBar(), h2('Your cart'), between(p('2 chairs'), '<b>$380.00</b>'), between(p('Delivery'), '<b>$40.00</b>'), '<hr>', div('position:relative', between('<b style="font-size:24px">Total</b>', '<b style="font-size:24px">$420.00</b>'), fab('right:-8px;top:-14px', { size: 66 })), btn('Pay now'), problem('How much am I paying?')),
  'Bỏ trạng thái focus.': crop(...article('Release notes'), code('.to-top:focus { outline: none }'), gap(2), between(row(keycap('Tab'), keycap('Tab'), keycap('Tab')), inline({ size: 68 })), problem('Am I on the button or not?')),

  // Visual design
  'Icon hoặc nhãn dễ nhận ra.': web(bar, ...article('Release notes'), ...more.slice(0, 2), layer('right:30px;bottom:28px', pill('Back to top'))),
  'Style thống nhất với design system.': crop(h1('Account'), field('Name', 'Jane Miller'), row(btn('Save'), btn('Cancel', 'outline')), gap(8), row(inline({ size: 62, radius: '9px' }), small('Back to top')), tag('Same blue, same corners, same icon set')),
  'Có trạng thái hover và focus rõ ràng.': crop(...article('Release notes'), gap(20), row(state('Default'), state('Hover', { bg: '#0b4a94', extra: 'box-shadow:0 12px 26px rgba(0,0,0,.36);' }, cursor(82, 44)), state('Focus', { cls: 'ring' }))),
  'Vị trí cố định ở góc dưới bên phải.': web(bar, ...article('Release notes'), ...more.slice(0, 2), outline('right:16px;bottom:14px;width:88px;height:88px'), tagAt('right:118px;bottom:42px', 'Bottom right'), fab()),
  'Che nội dung chính.': web(bar, h1('Return policy'), div('position:relative;font-size:22px;line-height:1.7', 'You can return any item within 30 days. Send it back in the original box, with the receipt. We refund you to the same card in 5 days.', fab('right:150px;top:36px', { size: 104 })), gap(16), problem('The button hides what I’m reading.')),
  'Vùng chạm nhỏ hơn 44×44px.': app(phoneBar(), ...article('Release notes'), lines(92, 96, 70), gap(24), problem('I keep missing it.'), fab('right:26px;bottom:34px', { size: 24 }), tagAt('right:62px;bottom:32px', '24×24px')),
  'Dùng icon khó hiểu thay cho mũi tên lên.': web(bar, ...article('Release notes'), ...more.slice(0, 2), problem('Is that “launch” something?'), fab(undefined, { size: 72, name: 'rocket' })),

  // Mobile & touch
  'Vùng chạm 44×44px.': app(phoneBar(), ...article('Release notes'), lines(92, 96, 88, 70), lines(94, 60), outline('right:20px;bottom:24px;width:76px;height:76px'), fab('right:32px;bottom:36px', { size: 52 }), tagAt('right:108px;bottom:46px', '44×44px or more')),
  'Đặt trong vùng ngón cái dễ với tới.': app(phoneBar(), layer(`inset:0;${thumb}`), ...article('Release notes'), lines(92, 96, 88, 70), fab('right:30px;bottom:40px'), tagAt('right:104px;bottom:54px', 'Easy thumb reach')),
  'Không đè lên navigation hoặc nút chat.': app(phoneBar(), ...article('Release notes'), lines(92, 96, 88, 70), layer('left:0;right:0;bottom:0;height:78px;background:#fff;border-top:1.5px solid #e3e6ea;display:flex;justify-content:space-around;align-items:center', icon('home', 28, '#006eee'), icon('search', 28, '#5a626b'), icon('bell', 28, '#5a626b'), icon('user', 28, '#5a626b')), fab('left:24px;bottom:98px', { name: 'chat', bg: '#0b0c0e', size: 56 }), fab('right:24px;bottom:98px', { size: 56 })),
  'Chừa khoảng cách an toàn với mép màn hình.': app(phoneBar(), ...article('Release notes'), lines(92, 96, 88, 70), fab('right:34px;bottom:40px', { size: 60 }), layer('right:0;bottom:69px;width:34px;border-top:3px solid #7427c4'), layer('right:62px;bottom:0;height:40px;border-left:3px solid #7427c4'), tagAt('right:108px;bottom:54px', '16px from each edge')),
  'Đặt ở góc khó với trên màn hình lớn.': app(phoneBar(), layer(`inset:0;${thumb}`), fab('left:22px;top:18px'), gap(70), lines(96, 90, 94, 62), lines(92, 96, 70), pop('left:28px;right:28px;bottom:50px', 'I need my other hand to reach it.')),
  'Dựa vào hover trên mobile.': app(phoneBar(), ...article('Release notes'), code('.to-top { opacity: 0 }', '.to-top:hover { opacity: 1 }').replace('17px', '15px'), gap(4), problem('Is there a way back up?'), layer('right:30px;bottom:36px;width:58px;height:58px;border-radius:50%;border:2.5px dashed #c5ccd3')),
  'Nhồi nhiều icon nổi ở phần dưới màn hình.': app(phoneBar(), ...article('Release notes'), lines(92, 96, 70), problem('Which one goes up?'), ...[['chat', '#0b0c0e', 18, 28], ['plus', '#217403', 88, 28], ['share', '#c2410c', 158, 28], ['star', '#7427c4', 228, 28], ['up', '#006eee', 298, 28], ['mic', '#dc2626', 298, 100]].map(([name, bg, left, bottom]) => fab(`left:${left}px;bottom:${bottom}px`, { name, bg, size: 60 }))),

  // Layout & positioning
  'Cố định nút theo viewport khi người dùng cuộn.': crop(h1('Release notes'), minis(mini('Halfway', { h: 300 }, miniText(110), scrollbar(40), fab('right:26px;bottom:18px', { size: 48 })), mini('Near the end', { h: 300 }, miniText(260), scrollbar(70), fab('right:26px;bottom:18px', { size: 48 }))), tag('position: fixed')),
  'Khoảng cách với mép nhất quán để căn chỉnh gọn gàng.': web(bar, ...article('Release notes'), ...more.slice(0, 2), fab('right:44px;bottom:44px', { size: 64 }), layer('right:0;bottom:75px;width:44px;border-top:3px solid #7427c4'), layer('right:75px;bottom:0;height:44px;border-left:3px solid #7427c4'), tagAt('right:124px;bottom:58px', '24px right, 24px bottom')),
  'Không đè lên sticky footer hoặc widget chat.': web(bar, ...article('Order 1042'), lines(92, 70), layer('left:0;right:0;bottom:0;height:80px;border-top:1.5px solid #dbe0e5;background:#fff;display:flex;align-items:center;justify-content:flex-end;gap:12px;padding:0 24px', btn('Cancel', 'outline'), btn('Save changes')), fab('right:26px;bottom:100px', { name: 'chat', bg: '#0b0c0e' }), fab('right:26px;bottom:174px')),
  'Để nút xê dịch khi cuộn.': crop(h1('Release notes'), minis(mini('Scroll a little', { w: 164, h: 270 }, miniText(60), fab('right:14px;bottom:14px', { size: 44 })), mini('Scroll more', { w: 164, h: 270 }, miniText(140), fab('left:50px;top:90px', { size: 44 })), mini('Scroll again', { w: 164, h: 270 }, miniText(230), fab('left:12px;bottom:84px', { size: 44 }))), problem('It moves every time I scroll.')),
  'Gắn nút vào nội dung có thể bị cuộn khuất.': web(bar, layer('left:0;right:0;top:-1px;height:44px;overflow:hidden', fab('right:34px;top:-26px', { size: 62 })), gap(18), ...more, tag('position: static'), problem('The button scrolled away with the text.'), scrollbar(60)),
}
