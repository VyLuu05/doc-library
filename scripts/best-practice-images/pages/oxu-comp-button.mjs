import { between, btn, card, code, crop, cursor, div, field, h1, h2, icon, keys, lines, measure, p, problem, row, small, speech, tag, target } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note, outline } from '../nav.mjs'
import { popup } from '../surface.mjs'

const sm = (t, kind = 'primary', cls = '') => btn(t, kind, `sm ${cls}`)
const text = (t) => `<span class="link" style="padding:0 10px">${t}</span>`
const right = (...c) => div('display:flex;justify-content:flex-end;align-items:center;gap:12px', ...c)
const iconBtn = (name, cls = '') => `<span class="${cls}" style="display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border:1.5px solid #cdd3d9;border-radius:9px;flex:none">${icon(name, 26)}</span>`
const tooltip = (t, style = '') => `<span style="display:inline-block;background:#0b0c0e;color:#fff;border-radius:7px;padding:7px 13px;font-size:17px;font-weight:500;${style}">${t}</span>`
const invoice = [h1('Invoice 1042'), p('Acme · $420 · Due May 3')]
const ratio = (name, sample, value) => between(row(sample, small(name)), note(value))

export default {
  // Labels
  'Dùng nhãn ngắn, trực tiếp, bắt đầu bằng động từ mô tả điều sẽ xảy ra.': crop(...invoice, lines(90, 76), div('position:relative', row(sm('Send invoice'), sm('Download PDF', 'outline')), outline('left:-8px;top:-8px;width:160px;height:60px')), gap(2), tag('Verb first: Send, Download')),
  'Giữ nhãn trên một dòng. Nếu thiếu chỗ, chuyển button xuống dưới nội dung liên quan.': crop(h1('Team'), card(h2('Invite your team'), p('Add people so they can see and edit your projects.'), sm('Invite team members')), tag('No room beside the text? Go below it')),
  'Nếu không có nhãn, dùng icon rõ nghĩa và thêm tooltip.': crop(h1('Report'), div('position:relative', row(iconBtn('pencil'), iconBtn('share'), iconBtn('trash')), cursor(172, 34)), div('padding-left:112px;margin-top:-4px', tooltip('Delete report', 'margin-left:4px;margin-top:20px')), lines(92, 84, 96, 60)),

  // Hierarchy
  'Dùng một primary button cho hành động chính của mỗi section.': crop(h1('Settings'), card(h2('Profile'), small('Name, photo and time zone'), row(sm('Save profile'), sm('Cancel', 'outline'))), card(h2('Team'), small('4 people'), row(sm('Invite people'), sm('See all', 'outline'))), tag('One filled button in each section')),
  'Dùng style ít nổi bật hơn cho secondary button.': crop(h1('New project'), field('Name', 'Acme website'), row(btn('Create project'), btn('Save draft', 'outline')), row(div('width:172px;text-align:center', note('Primary')), div('width:140px;text-align:center', note('Secondary')))),
  'Chọn kích thước dễ dùng mà không lấn át bố cục.': crop(h1('Orders'), ...['Order 1042', 'Order 1041'].map((t) => between(`<b>${t}</b>`, sm('View', 'outline'))), '<hr>', field('Order note', 'Leave at the front desk'), sm('Save note'), tag('44px tall: easy to tap, still calm')),

  // Groups
  'Canh phải nhóm button bên trong component có khung.': popup({ note: 'Right-aligned, primary last' }, h2('Rename project'), field('Name', 'Acme website'), right(sm('Cancel', 'outline'), sm('Save'))),
  'Primary button có thể đi cùng text button hoặc secondary button, vì cả hai đều tính là hành động phụ.': crop(h1('Invite people'), card(small('Primary + secondary'), row(sm('Send invite'), sm('Copy link', 'outline'))), card(small('Primary + text'), row(sm('Send invite'), text('Cancel'))), tag('One main action, one quiet one')),
  'Trong nhóm xếp dọc, luôn đặt primary button trên cùng.': crop(h1('Your trial ends today'), p('Keep your projects and your team.'), div('position:relative', btn('Choose a plan'), outline('inset:-8px')), btn('Remind me tomorrow', 'outline'), div('text-align:center', text('Not now'))),
  'Nhóm các text button với nhau. Một nhóm button nên có một hành động chính và một hành động ít nổi bật hơn.': crop(...invoice, lines(90, 76), gap(4), row(text('Send'), text('Download'), text('Cancel')), gap(4), problem('Which one sends the invoice?')),
  'Nhóm secondary button với text button, vì cả hai đều là hành động phụ.': crop(h1('Invite people'), field('Email', 'tom@acme.com'), row(btn('Send invite', 'outline'), text('Cancel')), gap(4), problem('Nothing here looks like the next step.')),
  'Nhóm hai primary button với nhau.': crop(h1('New project'), field('Name', 'Acme website'), row(btn('Create project'), btn('Save draft')), gap(4), problem('Both shout. Which one do I press?')),

  // Accessibility
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(...invoice, gap(2), row(btn('Send invoice', 'primary', 'ring'), btn('Download PDF', 'outline')), gap(6), keys('Tab', '-Go to the button'), keys('Enter', '-or', 'Space', '-Press it')),
  'Icon button cần tên truy cập được (`aria-label`) khớp với tooltip.': crop(h1('Report'), row(iconBtn('trash', 'ring'), tooltip('Delete report', 'margin-left:8px')), gap(2), code('<button aria-label="Delete report">'), speech('Delete report, button')),
  'Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.': crop(h1('Contrast'), ratio('Text', sm('Save'), '4.7:1'), ratio('Icon', iconBtn('trash'), '19.5:1'), ratio('Border', `<span class="btn sm" style="border:1.5px solid #7d8791;align-self:center">Cancel</span>`, '3.6:1'), gap(2), small('Text needs 4.5:1. Icons and borders need 3:1.')),
  'Vùng chạm tối thiểu 44 × 44 px.': crop(h1('Report'), gap(4), row(...['pencil', 'share', 'trash'].map((n) => div('margin-right:22px', target(icon(n, 30))))), row(...[0, 1, 2].map(() => div('width:64px;margin-right:22px', measure('44')))), gap(2), p('Small icon, full-size tap area.')),
}
