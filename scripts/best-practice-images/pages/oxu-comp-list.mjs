import { badge, code, crop, div, h1, icon, keys, p, problem, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

// One list item: icon tile, title + detail, action. `ring` draws the keyboard focus ring.
const item = (ic, title, detail, action = 'Open', { ring = false, style = '' } = {}) =>
  div(`display:flex;align-items:center;gap:14px;border:1.5px solid #dbe0e5;border-radius:11px;padding:12px 16px;background:#fff;${ring ? 'outline:3px solid #006eee;outline-offset:4px;' : ''}${style}`,
    `<span class="ficon">${icon(ic, 26, '#0058c2')}</span>`,
    div('flex:1;min-width:0', `<b style="font-size:20px;white-space:nowrap">${title}</b>`, `<div class="small" style="white-space:nowrap">${detail}</div>`),
    action)
const act = (t) => `<span class="link" style="font-size:19px">${t}</span>`
const items = (...c) => div('display:flex;flex-direction:column;gap:14px', ...c)

// Plain text list rows, with a marker in front.
const li = (marker, t, style = '') => div(`display:flex;gap:14px;font-size:22px;line-height:1.4;${style}`, `<span style="width:30px;flex:none;text-align:right;color:#3f444a">${marker}</span>`, `<span>${t}</span>`)
const ul = (...c) => div('display:flex;flex-direction:column;gap:10px', ...c)

export default {
  // Nhất quán
  'Đặt hình ảnh, chữ chính và hành động ở cùng vị trí trong mọi mục.': crop(h1('Team'), items(
    item('users', 'Design team', '6 people', act('Open')),
    item('chart', 'Analytics', '4 people', act('Open')),
    item('box', 'Operations', '9 people', act('Open'))), gap(2), tag('Icon, title, action: same place in every row')),
  'Dùng ngữ pháp nhất quán giữa các mục.': crop(h1('Getting started'), ul(
    li('•', 'Invite your team'),
    li('•', 'Create a project'),
    li('•', 'Connect billing'),
    li('•', 'Set up notifications')), gap(2), tag('Every item starts with a verb')),
  'Trộn các loại list (ví dụ bullet và số) trong một danh sách.': crop(h1('Getting started'), ul(
    li('•', 'Invite your team'),
    li('2.', 'Create a project'),
    li('•', 'Connect billing'),
    li('4.', 'Set up notifications')), gap(4), problem('Is this a sequence, or just a set?')),

  // Thứ tự
  'Sắp xếp mục hợp lý, ví dụ theo mức ưu tiên, thời gian hoặc bảng chữ cái.': crop(h1('Tasks'), items(
    item('warning', 'Fix payment error', 'Acme · Due today', badge('High', 'bad')),
    item('mail', 'Reply to Jane Miller', 'jane@acme.com · Due Friday', badge('Medium', 'warn')),
    item('file', 'Update the handbook', 'Acme · No due date', badge('Low'))), gap(2), tag('Sorted by priority: High to Low')),

  // Accessibility
  'Dùng markup danh sách đúng ngữ nghĩa (`ul` hoặc `ol`).': crop(h1('Projects'), ul(
    li('•', 'Acme website'),
    li('•', 'OXU mobile app'),
    li('•', 'Billing')), gap(2), code('<ul>', '  <li>Acme website</li>', '  <li>OXU mobile app</li>', '  <li>Billing</li>', '</ul>'), speech('List, 3 items. Bullet, Acme website, 1 of 3')),
  'Mục tương tác phải dùng được bằng bàn phím với focus ring nhìn thấy được.': crop(h1('Projects'), items(
    item('folder', 'Acme website', 'Updated today', act('Open')),
    item('folder', 'OXU mobile app', 'Updated Friday', act('Open'), { ring: true }),
    item('folder', 'Billing', 'Updated May 3', act('Open'))), gap(4), keys('Tab', '-Next item'), keys('Enter', '-Open item')),
}
