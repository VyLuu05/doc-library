import { card, code, crop, div, h1, icon, problem, silence, small, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note } from '../nav.mjs'

const rule = (color = '#e3e6ea', h = 1, extra = '') => div(`height:${h}px;background:${color};width:100%;flex:none;${extra}`)
const item = (ic, t, meta) => div('display:flex;align-items:center;gap:14px', icon(ic, 26, '#006eee'), div('', `<b>${t}</b>`, small(meta)))
const plain = (...c) => div('display:flex;flex-direction:column;gap:14px', ...c)

// Dark surface: text colours are checked against the background with contrast.py
const BG = '#3a424c'
const dark = (...c) => div(`background:${BG};border-radius:12px;padding:24px 26px;display:flex;flex-direction:column;gap:18px;color:#fff`, ...c)
const dRow = (t, meta) => div('', `<b>${t}</b>`, `<div style="font-size:18px;color:#d5dbe2">${meta}</div>`)

export default {
  // Tiết chế
  'Giữ divider kín đáo, và dùng tiết chế để nhóm nội dung liên quan.': crop(h1('Account'),
    card(item('user', 'Jane Miller', 'jane@acme.com'), item('mail', 'Email', 'Verified'), rule('#e3e6ea', 1, 'margin:6px 0'), item('shield', 'Security', 'Two-step is on'), item('bell', 'Alerts', 'Weekly digest')),
    tag('One thin, light line between two groups')),
  'Ưu tiên dùng khoảng cách trước để bố cục gọn và dễ lướt.': crop(h1('Account'),
    card(plain(item('user', 'Jane Miller', 'jane@acme.com'), item('mail', 'Email', 'Verified')), gap(18), plain(item('shield', 'Security', 'Two-step is on'), item('bell', 'Alerts', 'Weekly digest'))),
    tag('No line: extra space makes two groups')),
  'Làm divider nổi bật hoặc gây phân tâm khỏi nội dung.': crop(h1('Account'),
    card(item('user', 'Jane Miller', 'jane@acme.com'), rule('#0b0c0e', 5), item('mail', 'Email', 'Verified'), rule('#0b0c0e', 5), item('shield', 'Security', 'Two-step is on')),
    gap(4), problem('The thick black lines grab my eye before the text.')),
  'Lạm dụng full-width divider; quá nhiều đường kẻ làm giao diện rối.': crop(h1('Account'),
    div('display:flex;flex-direction:column;gap:9px', rule('#8e9ba8', 2), item('user', 'Jane Miller', 'jane@acme.com'), rule('#8e9ba8', 2), item('mail', 'Email', 'Verified'), rule('#8e9ba8', 2), item('shield', 'Security', 'Two-step is on'), rule('#8e9ba8', 2), item('bell', 'Alerts', 'Weekly digest'), rule('#8e9ba8', 2)),
    gap(4), problem('Lines everywhere. I can’t tell which items belong together.')),

  // Màu
  'Dùng màu xám sáng hơn hoặc tối hơn nền một hoặc hai bước (ví dụ nền Gray 600 với divider Gray 500 hoặc 400).': crop(h1('Dark card'),
    dark(dRow('Jane Miller', 'jane@acme.com'), rule('#56606b', 2), dRow('Acme', 'OXU workspace'), rule('#78828e', 2), dRow('Billing', 'Next invoice May 3')),
    div('display:flex;justify-content:space-between', note('Gray 500 on Gray 600'), note('Gray 400 on Gray 600'))),
  'Dùng màu tương phản cao cho divider; chúng thu hút quá nhiều chú ý.': crop(h1('Dark card'),
    dark(dRow('Jane Miller', 'jane@acme.com'), rule('#ffffff', 3), dRow('Acme', 'OXU workspace'), rule('#ffffff', 3), dRow('Billing', 'Next invoice May 3')),
    gap(4), problem('The bright white lines pull me away from the text.')),

  // Accessibility
  'Ẩn divider trang trí khỏi trình đọc màn hình; chỉ dùng separator có ngữ nghĩa khi nó thêm ý nghĩa.': crop(h1('Account'),
    card(item('user', 'Jane Miller', 'jane@acme.com'), rule('#e3e6ea', 1, 'margin:4px 0'), item('mail', 'Email', 'Verified')),
    code('<hr aria-hidden="true">'), silence('Divider skipped. Reads: Jane Miller, Email')),
}
