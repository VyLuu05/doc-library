import { badge, btn, card, crop, div, h1, link, problem, small, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

const heading = (size, weight, t, level, color = '#0b0c0e', just = 'space-between') =>
  div(`display:flex;align-items:center;justify-content:${just};gap:14px`, `<div style="font-size:${size}px;font-weight:${weight};line-height:1.3;color:${color}">${t}</div>`, tag(level))

// Reading text: each line must be 60–80 characters.
const LINES = [
  'Your projects are saved automatically while you work, so you',
  'can close the tab at any time. When you come back, Acme will',
  'open the last file and put the cursor where you left it. Share',
  'a link if you want teammates to see the same view as you do.',
]
LINES.forEach((l) => { if (l.length < 60 || l.length > 80) throw new Error(`Line has ${l.length} characters: ${l}`) })
const reading = (weight, color) => div(`font-size:16px;font-weight:${weight};line-height:1.4;color:${color};white-space:nowrap;display:flex;flex-direction:column`, ...LINES.map((l) => `<span>${l}</span>`))
const longBold = LINES.concat(['Invite people from the Members page whenever you are ready.'])

const FEAT = (f) => `font-feature-settings:${f};font-variant-numeric:${f === "'tnum'" ? 'tabular-nums' : 'proportional-nums'}`
const AMOUNTS = ['$1,111.11', '$8,888.88', '$1,818.18', '$8,181.81', '$1,111.88']
const NAMES = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli']
const numbers = (feat) => div('border:1.5px solid #dbe0e5;border-radius:12px;overflow:hidden;font-size:20px',
  div('display:flex;justify-content:space-between;padding:10px 18px;background:#f3f5f7;font-weight:600;font-size:18px;color:#3f444a', '<span>Customer</span><span>Total</span>'),
  ...NAMES.map((n, i) => div(`display:flex;justify-content:space-between;padding:9px 18px;border-top:1.5px solid #e3e6ea`, `<span>${n}</span>`, `<span style="font-weight:500;${FEAT(feat)}">${AMOUNTS[i]}</span>`)))

const menuText = (t) => `<span style="font-size:18px;font-weight:600;color:#3f444a">${t}</span>`

export default {
  // Headings
  'Dùng H1 một lần mỗi trang; giữ thứ tự H1 → H6, không nhảy cấp.': crop(
    heading(36, 700, 'Projects', 'H1'),
    heading(28, 600, 'Active projects', 'H2'),
    heading(22, 600, 'Acme website', 'H3'),
    small('Design review on Friday'),
    heading(22, 600, 'Acme mobile app', 'H3'),
    small('Waiting for approval'),
    gap(4),
    tag('One H1, then H2, then H3: no level skipped'),
  ),
  'Chọn cấp heading theo kích thước; hãy dùng đúng cấp và đúng style.': crop(
    heading(36, 700, 'Billing', 'H1'),
    small('Pick the heading that looks about right:'),
    heading(18, 600, 'Invoices', 'H4 (chosen for its small size)', '#0b0c0e', 'flex-start'),
    small('Acme · $420 · Due May 3'),
    gap(6),
    problem('I jumped from level 1 to 4. Did I miss a section?'),
  ),

  // Body
  'Dùng Paragraph Medium (16 px) cho chữ để đọc; giữ mỗi dòng khoảng 60–80 ký tự.': crop(
    h1('Autosave'),
    div('width:fit-content;display:flex;flex-direction:column;gap:10px', reading(400, '#3f444a'), `<div class="measure" style="width:100%"><span class="tag">60–80 characters per line</span></div>`),
    tag('Paragraph Medium · 16 px'),
  ),
  'Dùng Bold cho đoạn văn dài.': crop(
    h1('Autosave'),
    div('font-size:16px;font-weight:700;line-height:1.4;color:#0b0c0e;display:flex;flex-direction:column;white-space:nowrap', ...longBold.map((l) => `<span>${l}</span>`)),
    gap(4),
    problem('Everything is loud. I can’t tell what matters.'),
  ),

  // UI text
  'Dùng Paragraph Small (14 px) Medium hoặc Semi Bold cho nút, badge, link, header bảng, phân trang và giá trị trong card.': crop(
    h1('Orders'),
    div('display:flex;align-items:center;gap:18px', btn('Export', 'primary', 'sm'), badge('Paid', 'ok'), link('View details')),
    div('display:flex;justify-content:space-between;padding:10px 18px;background:#f3f5f7;border-radius:8px', menuText('Customer'), menuText('Date'), menuText('Total')),
    card(small('Open invoices'), '<b style="font-size:18px;font-weight:600">12</b>'),
    tag('Paragraph Small · 14 px · Medium or Semi Bold'),
  ),
  'Dùng style chữ UI làm heading.': crop(
    div('font-size:18px;font-weight:600;color:#3f444a', 'Team members'),
    '<div class="p">Invite people so they can see and edit your projects.</div>',
    '<div class="p">Jane Miller · jane@acme.com</div>',
    gap(4),
    tag('Paragraph Small used as a heading'),
    problem('The title is smaller than the text below it.'),
  ),

  // Numbers
  'Dùng chữ số đều độ rộng (tính năng `tnum` của Inter) trong bảng để các chữ số thẳng hàng.': crop(
    h1('Totals'),
    numbers("'tnum'"),
    tag('tnum: digits line up'),
  ),
  'Dùng chữ số tỉ lệ (proportional) trong bảng.': crop(
    h1('Totals'),
    numbers("'tnum' 0"),
    problem('The digits drift. Which total is bigger?'),
  ),
}
