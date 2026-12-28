import { btn, crop, cursor, div, h1, h2, icon, lines, measure, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note, outline, mini, minis } from '../nav.mjs'

const sm = (t, kind = 'primary') => btn(t, kind, 'sm')
const text = (t) => `<span class="link" style="padding:0 4px;color:#0058c2">${t}</span>`
const sec = (t) => `<span class="btn sm" style="border:1.5px solid #7d8791;background:#fff">${t}</span>`

const VARIANTS = {
  filled: 'background:#f1f3f5;',
  outlined: 'background:#fff;border:2px solid #7d8791;',
  elevated: 'background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.18);',
}
/** A card. `v` is filled, outlined or elevated; `style` adds to it. */
const cardx = (v, style, ...c) => div(`${VARIANTS[v]}border-radius:14px;padding:18px 20px;display:flex;flex-direction:column;gap:10px;min-width:0;${style}`, ...c)
const title = (t) => `<div style="font-size:22px;font-weight:600;line-height:1.3;color:#0b0c0e">${t}</div>`
const body = (t) => `<div style="font-size:19px;line-height:1.4;color:#3f444a">${t}</div>`
const photo = (h, style = '') => div(`height:${h}px;background:#b9d3f3;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none;${style}`, icon('image', 34, '#0b3a73'))

const wide = (t) => `<span style="display:block;width:100%">${t}</span>`

export default {
  // Content
  'Giữ tiêu đề card dưới 40 ký tự.': crop(h1('Billing'), cardx('filled', '', title('Your Acme plan renews May 3'), body('Next invoice: $420.')), div('width:100%;padding-right:150px', measure('27 characters')), gap(2), small('Short titles scan fast and never wrap.')),
  'Dùng phần thân để giải thích người dùng sẽ thấy gì tiếp theo.': crop(h1('Team'), cardx('filled', '', title('Invite your team'), body('Next, you pick a role for each person. They get an email right away.'), sm('Invite people')), gap(2), tag('Body says what comes next')),
  'Mô tả chủ đề chính của trang được liên kết một cách rõ ràng, ngắn gọn.': crop(h1('Help'), cardx('filled', '', title('Billing history'), body('See every Acme invoice and download PDF copies.'), `<span class="link" style="color:#0058c2">View invoices</span>`), gap(2), div('display:flex;align-items:center;gap:12px', icon('arrow', 28, '#7427c4'), tag('Opens: Invoices page'))),
  'Dùng CTA dạng primary, secondary hoặc text.': crop(h1('Three CTA styles'),
    cardx('filled', '', row(div('flex:1', title('Upgrade to Pro')), sm('Upgrade')), tag('Primary')),
    cardx('filled', '', row(div('flex:1', title('Compare plans')), sec('Compare')), tag('Secondary')),
    cardx('filled', '', row(div('flex:1', title('Read the guide')), text('Read more')), tag('Text'))),

  // Layout
  'Hiện các card liên quan cùng nhau.': crop(h1('Projects'), div('display:grid;grid-template-columns:1fr 1fr;gap:14px', ...['Acme website', 'Acme app', 'Acme docs', 'Acme brand'].map((t, i) => cardx('filled', 'padding:16px', icon(['monitor', 'mobile', 'book', 'star'][i], 28, '#006eee'), title(t), small('Active')))), gap(2), tag('Related cards sit together')),
  'Canh card theo bố cục trang: canh giữa hoặc canh trái.': crop(minis(
    mini('Left-aligned page', { w: 240, h: 380 }, div('position:absolute;left:16px;right:16px;top:18px;display:flex;flex-direction:column;gap:12px', '<b style="font-size:21px">Plans</b>', ...[['Basic', 'For small teams'], ['Pro', 'For growing teams']].map(([t, d]) => cardx('filled', 'padding:12px', `<b style="font-size:19px">${t}</b>`, small(d))))),
    mini('Centered page', { w: 240, h: 380 }, div('position:absolute;left:16px;right:16px;top:18px;display:flex;flex-direction:column;gap:12px;align-items:center;text-align:center', '<b style="font-size:21px">Plans</b>', ...[['Basic', 'For small teams'], ['Pro', 'For growing teams']].map(([t, d]) => cardx('filled', 'padding:12px;width:100%;align-items:center', `<b style="font-size:19px">${t}</b>`, small(d))))))),
  'Chọn nền card theo trang: xám trên nền trắng, trắng trên nền xám. Card ảnh cũng có thể dùng nền phù hợp.': crop(minis(
    mini('Grey card, white page', { w: 240, h: 340 }, div('position:absolute;left:16px;right:16px;top:18px;display:flex;flex-direction:column;gap:12px', '<b style="font-size:21px">Team</b>', cardx('filled', 'padding:14px', title('Invite'), small('Add people')), cardx('filled', 'padding:14px', title('Roles'), small('Set access')))),
    mini('White card, grey page', { w: 240, h: 340, style: 'background:#e6eaee' }, div('position:absolute;left:16px;right:16px;top:18px;display:flex;flex-direction:column;gap:12px', '<b style="font-size:21px">Team</b>', cardx('elevated', 'padding:14px;box-shadow:none', title('Invite'), small('Add people')), cardx('elevated', 'padding:14px;box-shadow:none', title('Roles'), small('Set access')))))),
  'Trộn style hoặc cách canh lề card trong cùng một nhóm.': crop(h1('Plans'), cardx('filled', 'padding:14px 18px', title('Basic'), small('For small teams')), cardx('outlined', 'padding:14px 18px;align-items:center;text-align:center', title('Pro'), small('For growing teams')), cardx('elevated', 'padding:14px 18px;align-items:flex-end;text-align:right', title('Business'), small('For large teams')), gap(2), problem('Why does each card look different?')),
  'Ép nội dung vào card khi khoảng cách, tiêu đề hoặc divider tạo phân cấp thị giác đơn giản hơn.': crop(h1('Notifications'), ...['Email alerts are on.', 'Push alerts are off.', 'Weekly digest is on Monday.'].map((t) => cardx('outlined', 'padding:12px 18px', body(t))), gap(2), problem('Boxes everywhere. Where do I look first?')),

  // Appearance
  'Đổi màu, cỡ chữ hoặc shadow đã được duyệt.': crop(h1('Billing'), cardx('filled', 'background:#f9c6e4;box-shadow:0 14px 0 rgba(0,0,0,.35);border-radius:4px', `<div style="font-size:34px;font-weight:800;color:#7a0d52;font-family:serif">Your Acme plan</div>`, `<div style="font-size:14px;color:#7a0d52">Next invoice: $420</div>`, sm('View')), gap(8), problem('This doesn’t look like the rest of OXU.')),
  'Đổi tỉ lệ ảnh 16:9 hoặc chỉnh chiều cao ảnh.': crop(h1('Guides'), row(
    div('flex:1;min-width:0;display:flex;flex-direction:column;gap:10px', cardx('filled', 'padding:12px', photo(130), title('Getting started')), tag('16:9')),
    div('flex:1;min-width:0;display:flex;flex-direction:column;gap:10px', cardx('filled', 'padding:12px', photo(190), title('Invite your team')), tag('Stretched taller'))).replace('class="row"', 'class="row" style="align-items:flex-start"'), gap(2), problem('The images don’t line up. It looks messy.')),

  // Accessibility
  'Nếu cả card click được, dùng một link có tên rõ ràng; tránh các thành phần tương tác lồng nhau có đích khác nhau.': crop(h1('Guides'),
    div('position:relative', cardx('filled', '', photo(110), `<span class="link" style="font-size:22px;white-space:normal;color:#0058c2">Acme pricing guide</span>`, body('Compare plans and costs.')), outline('inset:-8px')),
    gap(2), tag('One link covers the whole card'), speech('Acme pricing guide, link')),
  'Dùng đúng cấp heading cho tiêu đề card.': crop(div('display:flex;align-items:center;gap:12px', h2('Recent projects'), tag('h2')),
    ...['Acme website', 'Acme app'].map((t) => cardx('filled', 'padding:14px 18px', row(div('flex:1', title(t)), tag('h3')), small('Updated today'))),
    gap(2), small('Card titles sit one level below the section heading.')),
  'Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.': crop(h1('Contrast'),
    cardx('outlined', 'border:2px solid #7d8791', row(icon('calendar', 30, '#4a525a'), title('Team meeting')), body('Monday, 10:00')),
    row(div('flex:1', small('Text #3f444a on white')), note('9.8:1')), row(div('flex:1', small('Icon #4a525a on white')), note('7.9:1')), row(div('flex:1', small('Border #7d8791 on white')), note('3.6:1')),
    small('Text needs 4.5:1. Icons and borders need 3:1.')),
}
