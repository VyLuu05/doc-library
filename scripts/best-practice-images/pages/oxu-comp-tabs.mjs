import { card, code, crop, cursor, div, field, h1, h2, icon, keys, lines, measure, p, phone, problem, search, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { layer, note, outline } from '../nav.mjs'

// One tab. kind: primary = underline, secondary = pill.
const tab = (t, { on = false, focus = false, kind = 'primary', w, wrap = false, h = 52 } = {}) => {
  const base = `height:${h}px;flex:none;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 16px;font-size:19px;line-height:1.25;${w ? `width:${w}px;` : ''}${wrap ? '' : 'white-space:nowrap;'}`
  const look = kind === 'primary'
    ? `border-bottom:3px solid ${on ? '#006eee' : 'transparent'};color:${on ? '#0058c2' : '#5a626b'};font-weight:${on ? 600 : 500};`
    : `border-radius:26px;margin:0 3px;border:1.5px solid ${on ? '#0058c2' : '#7d8791'};background:${on ? '#e8f2ff' : '#fff'};color:${on ? '#0058c2' : '#3f444a'};font-weight:${on ? 600 : 500};`
  const ring = focus ? 'outline:3px solid #006eee;outline-offset:-3px;border-radius:6px;' : ''
  return `<div style="${base}${look}${ring}">${t}</div>`
}
const tabs = (items, { active = 0, focus = -1, kind = 'primary', style = '', ...o } = {}) =>
  div(`display:flex;align-items:flex-end;${kind === 'primary' ? 'border-bottom:1.5px solid #7d8791;' : ''}${style}`,
    ...items.map((t, i) => tab(t, { on: i === active, focus: i === focus, kind, ...o })))

const profile = [field('Name', 'Jane Miller'), field('Email', 'jane@acme.com')]

export default {
  // Nội dung
  'Nhóm nội dung cùng cấp phân cấp vào tabs, thành các nhóm được định nghĩa rõ.': crop(h1('Account'), tabs(['Profile', 'Security', 'Notifications']), ...profile, tag('Same level, one group')),
  'Đưa các component hỗ trợ vào tab khi chúng giúp người dùng hoàn thành luồng việc.': crop(h1('Acme files'), tabs(['Overview', 'Files', 'Activity'], { active: 1 }), search('Search files'), `<div class="file"><span class="ficon">${icon('file', 28, '#006eee')}</span><div style="flex:1"><b>Contract.pdf</b><div class="small">Uploaded by Jane Miller</div></div></div>`, tag('Search sits inside the tab it helps')),
  'Dùng tabs cho nội dung tuần tự phải đọc theo thứ tự. Thay vào đó, tạo phân cấp trong nội dung bằng typography và khoảng trắng.': crop(h1('Get started'), tabs(['1. Install', '2. Connect', '3. Publish'], { active: 1 }), p('Connect OXU to Acme before you publish.'), lines(92, 80), gap(4), problem('Did I skip a step? I can’t read this in order.')),
  'Dùng tabs để so sánh song song.': crop(h1('Choose a plan'), tabs(['Basic', 'Pro'], { active: 0 }), card(h2('Basic'), p('$9 per month'), small('1 project · 2 people')), gap(4), problem('I can’t see both plans together to compare.')),

  // Nhãn
  'Dùng nhãn rõ ràng, ngắn gọn, giúp người dùng biết trước nội dung.': crop(h1('Acme'), tabs(['Overview', 'Billing', 'Members', 'Settings']), lines(94, 80, 88), gap(2), tag('Short labels: I know what is inside')),
  'Để nhãn tab xuống dòng thứ hai.': crop(h1('Acme'), tabs(['Payment methods', 'Team members', 'Settings'], { w: 140, wrap: true, h: 74 }), lines(94, 80), gap(4), problem('Which line belongs to which tab?')),
  'Cắt nhãn trừ khi bắt buộc, vì chữ bị cắt khó hiểu hơn.': crop(h1('Acme'), tabs(['Billing and pa…', 'Team mem…', 'Notifi…'], { active: 0, w: 160 }), lines(94, 80), gap(4), problem('What is “Notifi…”? I can’t tell.')),

  // Dùng đúng component
  'Dùng tabs để điều hướng trang hoặc cho luồng làm đổi ngữ cảnh.': crop(h1('Acme shop'), div('position:relative', tabs(['Shop', 'Cart', 'Pay now'], { active: 0 }), cursor(214, 44)), lines(90, 76), gap(8), code('/shop  →  /checkout'), gap(2), problem('I pressed a tab and the whole page changed.')),
  'Trộn các biến thể tab trong một nhóm.': crop(h1('Acme'), div('display:flex;align-items:center', tab('Overview', { on: true }), tab('Billing', { kind: 'secondary' }), tab('Members')), lines(94, 80), gap(4), problem('Are these even the same kind of tab?')),

  // Tab cuộn được
  'Đặt tab cuộn được đầu tiên cách mép đầu 52 px để thấy rõ còn tab khác.': phone(
    h1('Acme'), `<div data-bleed style="margin:0 -28px">${div('display:flex;padding-left:52px;border-bottom:1.5px solid #7d8791;overflow:hidden', ...['Overview', 'Billing', 'Members', 'Settings', 'Activity'].map((t, i) => tab(t, { on: i === 0 })))}${measure('52', '52px')}</div>`, lines(92, 80, 88), tag('Starts 52 px in')),

  // Accessibility
  'Dùng role `tablist`, `tab` và `tabpanel`.': crop(tag('role="tablist"'), tabs(['Profile', 'Security', 'Notifications']), div('padding-left:6px', tag('role="tab"')), card(tag('role="tabpanel"'), field('Name', 'Jane Miller'))),
  'Phím mũi tên di chuyển giữa các tab; phím Tab đi vào panel.': crop(h1('Account'), tabs(['Profile', 'Security', 'Notifications'], { active: 1, focus: 1 }), card(small('Security'), p('Two-step sign-in is on.')), gap(4), keys('←', '→', '-Move between tabs'), keys('Tab', '-Go into the panel')),
  'Đánh dấu tab đang chọn bằng `aria-selected="true"`.': crop(h1('Account'), tabs(['Profile', 'Security', 'Notifications']), gap(2), code('<button role="tab" aria-selected="true">'), speech('Profile, tab, selected, 1 of 3')),
}
