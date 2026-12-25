import { alert, badge, btn, code, crop, cursor, div, error, field, h1, icon, keys, lines, p, problem, small, speech, tag } from '../kit.mjs'
import { gap, tip } from '../data.mjs'

const sm = (t, kind = 'primary', cls = '') => btn(t, kind, `sm ${cls}`)
const iconBtn = (name, cls = '') => `<span class="${cls}" style="display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border:1.5px solid #cdd3d9;border-radius:9px;flex:none">${icon(name, 26)}</span>`
// Tooltip placed in the normal flow (inside a column).
const tt = (t) => `<span style="display:inline-block;background:#0b0c0e;color:#fff;border-radius:8px;padding:9px 14px;font-size:17px;font-weight:500;line-height:1.35;white-space:nowrap">${t}</span>`
const at = (style, t) => tip(`white-space:nowrap;${style}`, t)
const rel = (h, ...c) => div(`position:relative;height:${h}px;flex:none;display:flex;align-items:flex-start`, ...c)
const mid = (t) => tag(t).replace('class="tag"', 'class="tag" style="align-self:center"')
const slot = (html) => div('height:62px;display:flex;align-items:center', html)
const col = (el, tipHtml, label) => div('width:180px;display:flex;flex-direction:column;align-items:center;gap:12px', slot(el), tipHtml, mid(label))
const name = (t, w = 330) => `<span class="link" style="display:block;width:${w}px;overflow:hidden;text-overflow:ellipsis">${t}</span>`
const fileRow = (t, date) => div('display:flex;align-items:center;gap:12px;border-bottom:1.5px solid #e3e6ea;padding-bottom:12px', icon('file', 26, '#5a626b'), name(t), '<span style="flex:1"></span>', small(date))
const LONG = 'Exports every invoice from the last 24 months, grouped by customer, with taxes, discounts, refunds and payment notes. Large exports are emailed as a CSV file within 15 minutes.'
const FILES = ['Acme-quarterly-marketing-budget-2027-draft.pdf', 'Acme-quarterly-marketing-budget-2027-final.pdf']

export default {
  // Khi nào dùng
  'Dùng tooltip trên icon button để hiện nhãn của button.': crop(h1('Report'), rel(130, div('display:flex;gap:14px', iconBtn('pencil'), iconBtn('share'), iconBtn('trash')), cursor(182, 38), at('left:100px;top:70px', 'Delete report')), lines(92, 84, 96, 60)),
  'Dùng tooltip cho ngữ cảnh hữu ích nhưng không quan trọng, như phím tắt.': crop(h1('Editor'), lines(92, 84), rel(130, sm('Save draft', 'outline'), cursor(104, 30), at('left:0;top:62px', 'Shortcut: Ctrl + S')), tag('Nice to know. The button works without it.')),
  'Khi buộc phải cắt chữ, hiện đầy đủ nội dung trong tooltip.': crop(h1('Files'), rel(130, div('display:flex;align-items:center;gap:12px', icon('file', 26, '#5a626b'), name(FILES[1])), cursor(230, 22), at('left:38px;top:62px', FILES[1])), lines(92, 84)),
  'Chỉ dùng tooltip trên thành phần tương tác, như button, link và mục menu.': crop(h1('Team'), div('display:flex;justify-content:space-between', col(iconBtn('plus'), tt('Add member'), 'button'), col('<span class="link">Pricing page</span>', tt('Opens in new tab'), 'link'), col('<div class="menu" style="margin:0;width:150px"><div class="opt">Archive</div></div>', tt('Move to archive'), 'menu item'))),
  'Thêm tooltip cho button có nhãn khi hành động đã rõ ràng.': crop(h1('Invoice 1042'), lines(90, 76), rel(130, sm('Send invoice'), cursor(126, 30), at('left:0;top:62px', 'Send invoice')), problem('It only repeats what the button already says.')),
  'Dùng tooltip trên thành phần không tương tác, như badge.': crop(h1('Invoice 1042'), rel(130, div('display:flex;align-items:center;gap:14px', p('Status'), badge('Paid', 'ok')), cursor(116, 22), at('left:40px;top:62px', 'Paid on Apr 28')), problem('I can’t reach a badge with my keyboard.')),
  'Dùng tooltip trên button bị vô hiệu; hãy giải thích lý do hành động không khả dụng ở chỗ khác.': crop(h1('Invite people'), field('Email', 'jane@acme.com'), rel(120, '<div class="btn sm" style="background:#e3e8ed;color:#6b7580">Send invite</div>', cursor(110, 30), at('left:0;top:62px', 'Email domain is not allowed')), problem('A disabled button can’t be focused. I never see why.')),

  // Thông tin quan trọng
  'Hiện thông tin quan trọng trực tiếp trên UI để luôn nhìn thấy.': crop(h1('Plan'), alert('info', 'Your trial ends on May 3. Add a card to keep your projects.'), sm('Add card'), tag('Always visible, no hover needed')),
  'Với yêu cầu nhập liệu, dùng thông báo validation hoặc hướng dẫn trên màn hình thay vì tooltip.': crop(h1('Create password'), field('Password', '••••••••', 'bad'), error('Use at least 12 characters and one number.'), tag('The rule is written on the screen')),
  'Giấu thông tin người dùng cần để hoàn thành việc trong tooltip.': crop(h1('Create password'), div('position:relative;height:108px', div('display:flex;align-items:center;gap:8px;height:30px', '<b style="font-size:18px">Password</b>', icon('help', 22, '#5a626b')), cursor(112, 22), at('left:150px;top:-4px', 'At least 12 characters, one number'), '<div class="input" style="margin-top:12px">••••••••</div>'), problem('I only learn the rule if I hover.')),
  'Dùng tooltip làm nơi duy nhất chứa thông tin quan trọng.': crop(h1('Upgrade'), p('Pro plan for your team'), rel(130, btn('Upgrade to Pro', 'primary', 'sm'), cursor(150, 30), at('left:0;top:62px', 'Billed $49 today, then every month')), problem('I only learn the price if I hover.')),
  'Cắt chữ mà không cho người dùng cách đọc đầy đủ.': crop(h1('Files'), ...FILES.map((f, i) => div('position:relative', fileRow(f, 'Apr 16'), i === 1 ? cursor(372, 12) : '')), gap(4), problem('Both names look the same. Which one is final?')),

  // Nội dung và vị trí
  'Giữ nội dung tooltip ngắn, đầy đủ thông tin, trong giới hạn ký tự.': crop(h1('Orders'), rel(130, iconBtn('filter'), cursor(38, 38), at('left:0;top:70px', 'Filter by status')), lines(92, 84, 60), tag('Short, one line')),
  'Đặt tooltip sao cho các thành phần quan trọng vẫn nhìn thấy được.': crop(div('position:relative;height:56px', h1('Invoice 1042'), div('position:absolute;right:0;top:0', iconBtn('share')), cursor(500, 32), at('right:70px;top:9px', 'Share invoice')), div('display:flex;justify-content:space-between;align-items:center', p('Due May 3'), '<b>Total $420</b>'), lines(90, 76), tag('The amount stays visible')),
  'Dùng tooltip cho nội dung dài hơn 150 ký tự; hãy dùng dialog cho mô tả chi tiết.': crop(h1('Reports'), rel(230, sm('Export all', 'outline'), cursor(104, 30), tip('width:430px;left:0;top:62px;line-height:1.4', LONG)), tag('Over 150 characters'), problem('Too much to read before it disappears.')),
  'Để tooltip che các thành phần quan trọng.': crop(div('position:relative;height:56px', h1('Invoice 1042'), div('position:absolute;right:0;top:0', iconBtn('share')), cursor(500, 32)), div('display:flex;justify-content:space-between;align-items:center;position:relative', p('Due May 3'), '<b>Total $420</b>', at('right:0;top:-12px;z-index:7', 'Share invoice')), lines(90, 76), problem('The tooltip hides the amount I need.')),

  // Accessibility
  'Hiện tooltip cả khi focus bàn phím lẫn khi hover, và ẩn bằng Esc.': crop(h1('Report'), div('display:flex;justify-content:space-between', div('width:250px;position:relative;height:170px', iconBtn('pencil'), cursor(38, 38), at('left:0;top:70px', 'Edit report'), `<div style="position:absolute;left:0;top:124px">${tag('Hover')}</div>`), div('width:250px;position:relative;height:170px', iconBtn('trash', 'ring'), at('left:0;top:70px', 'Delete report'), `<div style="position:absolute;left:0;top:124px">${tag('Keyboard focus')}</div>`)), keys('Esc', '-Hides the tooltip')),
  'Liên kết tooltip với thành phần bằng `aria-describedby`.': crop(h1('Report'), rel(120, iconBtn('folder', 'ring'), at('left:0;top:70px', 'Moves to the archive')), code('<button aria-label="Archive"', '        aria-describedby="tip">', '<div role="tooltip" id="tip">'), speech('Archive, button. Moves to the archive.')),
}
