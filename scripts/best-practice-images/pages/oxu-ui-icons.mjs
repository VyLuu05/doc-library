import { card, crop, cursor, code, div, field, h1, h2, hr, icon, p, problem, row, setting, small, speech, tag, toggle } from '../kit.mjs'
import { gap } from '../data.mjs'

const GRAY = '#444746'
const BLUE = '#026EEE'
const filled = (name, size, color) => icon(name, size, color).replace('fill="none"', `fill="${color}"`)
const iconBtn = (name) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border:1.5px solid #cdd3d9;border-radius:9px;flex:none">${icon(name, 26, GRAY)}</span>`
const tooltip = (t, style = '') => `<span style="display:inline-block;background:#0b0c0e;color:#fff;border-radius:7px;padding:7px 13px;font-size:17px;font-weight:500;${style}">${t}</span>`
const item = (ic, label, size, color = GRAY, style = '') => `<div style="display:flex;align-items:center;gap:10px;color:${color};font-size:20px;font-weight:500;${style}">${ic.startsWith('<') ? ic : icon(ic, size, color)}<span>${label}</span></div>`
const nav = (ic, label, color = GRAY, bold = false) => `<div style="display:flex;align-items:center;gap:12px;height:48px;padding:0 14px;color:${color};font-size:20px;font-weight:${bold ? 600 : 500}">${ic}<span>${label}</span></div>`
const status = (ic, color, label) => `<div style="display:flex;align-items:center;gap:10px;font-size:20px;color:#0b0c0e">${icon(ic, 16, color)}<span>${label}</span></div>`
const bar = (w, h) => `<span style="display:inline-block;width:${w}px;height:${h}px;background:#7427c4;flex:none"></span>`
const lineBox = (...c) => `<div style="display:flex;align-items:center;gap:8px;height:28px;width:fit-content;padding:0 10px;font-size:20px;line-height:28px;color:${GRAY};font-weight:500;outline:2px dashed #7427c4;outline-offset:3px">${c.join('')}</div>`

const ROWS = [['calendar', 'Calendar'], ['mail', 'Messages'], ['pin', 'Location']]

export default {
  'Dùng icon tiết chế: hoàn thiện bố cục trước, rồi mới thêm icon ở nơi nhãn cần hỗ trợ thị giác.':
    crop(h1('Settings'), field('Name', 'Jane Miller'), field('Email', 'jane@acme.com'), hr(), item('bell', 'Notifications', 24), gap(2), tag('Layout first. One icon where it helps')),

  'Chỉ dùng icon không nhãn cho hành động quen thuộc (Delete, Edit, Close) hoặc khi thiếu chỗ, và luôn thêm tooltip cùng tên truy cập được (accessible name).':
    crop(h1('Report'), div('position:relative', row(iconBtn('pencil'), iconBtn('trash')), cursor(100, 30)), div('padding-left:70px;margin-top:-2px', tooltip('Delete')), gap(2), code('<button aria-label="Delete">'), speech('Delete, button')),

  'Dùng icon kèm nhãn để làm nổi một khái niệm hoặc củng cố nhãn.':
    crop(h1('Account'), card(row(`<span style="width:52px;height:52px;border-radius:10px;background:#e8f2ff;display:flex;align-items:center;justify-content:center;flex:none">${icon('shield', 28, GRAY)}</span>`, div('', '<b>Two-step verification</b>', small('Protects Jane’s account'))), hr(), row(icon('lock', 24, GRAY), '<b style="color:#444746">Change password</b>')), gap(2), tag('Icon and label say the same thing')),

  '16 px cho hành động inline và phụ, mục dropdown, icon trong ô nhập.':
    crop(
      row(div('flex:1', `<div class="input">${icon('search', 16, GRAY)}<span style="margin-left:10px">Acme</span></div>`), tag('16 px')),
      row(div('flex:1', `<div class="menu" style="margin-top:0">${[['pencil', 'Edit'], ['share', 'Share'], ['trash', 'Delete']].map(([n, t]) => `<div class="opt" style="justify-content:flex-start;gap:12px;color:${GRAY}">${icon(n, 16, GRAY)}<span>${t}</span></div>`).join('')}</div>`), tag('16 px')),
      row(div('flex:1', item('retry', 'Retry upload', 16, BLUE)), tag('16 px'))),

  '20 px cho mục điều hướng, menu và nút.':
    crop(
      row(div('flex:1;border:1.5px solid #dbe0e5;border-radius:12px;padding:8px', nav(icon('home', 20, GRAY), 'Home'), nav(icon('chart', 20, GRAY), 'Reports'), nav(icon('users', 20, GRAY), 'Team')), tag('20 px')),
      row(`<div class="btn primary">${icon('plus', 20, '#fff')}<span>New project</span></div>`, tag('20 px'))),

  'Trộn icon outline và filled trong cùng một nhóm, trừ mục menu đang mở.':
    crop(h1('Menu'), div('border:1.5px solid #dbe0e5;border-radius:12px;padding:8px', nav(filled('home', 22, GRAY), 'Home'), nav(icon('folder', 22, GRAY), 'Projects'), nav(filled('chat', 22, GRAY), 'Messages'), nav(icon('bell', 22, GRAY), 'Alerts')), gap(4), problem('Solid and line icons mixed. Which page am I on?')),

  'Dùng một màu đặc khớp với nhãn. Icon tương tác mặc định dùng Gray `#444746` và Primary `#026EEE` khi đang mở.':
    crop(h1('Menu'), div('border:1.5px solid #dbe0e5;border-radius:12px;padding:8px', nav(filled('home', 22, BLUE), 'Home', BLUE, true), nav(icon('folder', 22, GRAY), 'Projects'), nav(icon('users', 22, GRAY), 'Team')), row(tag('Open: #026EEE'), tag('Default: #444746'))),

  'Giữ màu ngữ nghĩa cho icon trạng thái.':
    crop(h1('Upload status'), div('display:flex;flex-direction:column;gap:18px', status('check', '#217403', 'Saved to Acme'), status('warning', '#b45309', 'File is almost full'), status('x', '#dc2626', 'Upload failed'), status('info', '#0058c2', 'Jane can view this file')), gap(2), tag('Green, orange, red, blue. Always with text')),

  'Khớp với line height của nhãn và giữ khoảng cách đều giữa icon và nhãn.':
    crop(h1('Shortcuts'), div('display:flex;flex-direction:column;gap:24px;padding-left:6px', ...ROWS.map(([n, t]) => lineBox(icon(n, 20, GRAY), t))), gap(6), tag('Icon fits the 28 px line. Same gap in every row')),

  'Canh giữa icon với nhãn ngắn; canh trên trái khi đặt cạnh chữ nhiều dòng.':
    crop(
      card(row(icon('bell', 24, GRAY), `<b style="color:${GRAY}">Notifications</b>`)),
      tag('Short label: centred'),
      card(`<div style="display:flex;align-items:flex-start;gap:12px"><span style="margin-top:2px;display:inline-flex">${icon('info', 24, '#0058c2')}</span><div class="p">Jane can view and comment on this file, but only the owner at Acme can delete it.</div></div>`),
      tag('Several lines: top left')),
}
