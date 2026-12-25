import { crop, cursor, div, h1, icon, keys, lines, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap, toast } from '../data.mjs'
import { layer } from '../nav.mjs'

const RED = '#b91c1c'
const tooltip = (t, style = '') => `<span style="display:inline-block;background:#0b0c0e;color:#fff;border-radius:7px;padding:7px 13px;font-size:17px;font-weight:500;white-space:nowrap;${style}">${t}</span>`
/** Icon-only "More actions" trigger. */
const more = (open = false, ring = false) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border:1.5px solid #7d8791;border-radius:9px;flex:none;${open ? 'background:#e8f2ff;border-color:#006eee;' : ''}${ring ? 'outline:3px solid #006eee;outline-offset:3px;' : ''}">${icon('more', 26)}</span>`
/** One menu item. */
const item = (ic, label, { hl = false, red = false, ring = false, kbd = '', sub = false } = {}) => div(
  `display:flex;align-items:center;gap:12px;height:44px;padding:0 12px;border-radius:7px;font-size:19px;white-space:nowrap;color:${red ? RED : '#0b0c0e'};${hl ? 'background:#e8f2ff;' : ''}${ring ? 'outline:3px solid #006eee;outline-offset:-3px;' : ''}`,
  icon(ic, 20, red ? RED : '#4a525a'), `<span style="flex:1">${label}</span>`,
  kbd ? `<span style="color:#5a626b;font-size:16px">${kbd}</span>` : '', sub ? icon('chevron', 18, '#5a626b') : '')
const panel = (w, ...c) => div(`width:${w}px;flex:none;border:1.5px solid #cdd3d9;border-radius:11px;padding:7px;background:#fff;box-shadow:0 10px 26px rgba(0,0,0,.14)`, ...c)
const rule = '<hr style="margin:6px 0">'
const link = (t) => row(div('width:26px;height:2px;background:#7427c4;flex:none'), tag(t))

export default {
  // Hành vi
  'Đóng menu sau khi chọn một mục.': crop(h1('Invoice 1042'),
    div('display:flex;gap:14px;align-items:flex-start',
      div('width:252px;flex:none;display:flex;flex-direction:column;gap:8px', small('1. Choose an item'), more(true), div('position:relative', panel(240, item('pencil', 'Rename'), item('file', 'Duplicate', { hl: true }), item('upload', 'Export')), cursor(140, 56))),
      div('width:40px;flex:none;padding-top:92px', icon('arrow', 36, '#217403')),
      div('flex:1;min-width:0;display:flex;flex-direction:column;gap:8px', small('2. Menu closes'), more(false, true), gap(6), toast('Duplicated'))),
    gap(2), tag('Item chosen: the menu closes')),

  'Thêm tooltip cho trigger chỉ có icon.': crop(h1('Invoice 1042'), p('Acme · $420 · Due May 3'), lines(90, 76),
    div('position:relative;height:130px', row(more(false, true)), layer('left:2px;top:68px;z-index:6', tooltip('More actions')), cursor(26, 30)),
    tag('Icon only: name it with a tooltip')),

  'Lồng quá một cấp.': crop(h1('Invoice 1042'),
    div('position:relative;height:250px',
      layer('left:0;top:0', panel(190, item('pencil', 'Rename'), item('folder', 'Move to', { hl: true, sub: true }), item('upload', 'Export'))),
      layer('left:170px;top:52px;z-index:2', panel(190, item('file', 'Projects'), item('folder', 'Archive', { hl: true, sub: true }), item('plus', 'New folder'))),
      layer('left:340px;top:104px;z-index:3', panel(190, item('file', '2026', { hl: true, sub: true }), item('file', '2027')))),
    problem('I lost track of where I am.')),

  // Thứ tự
  'Đặt hành động phá huỷ ở cuối, sau một divider.': crop(h1('Invoice 1042'),
    div('display:flex;gap:16px;align-items:flex-start', panel(270, item('pencil', 'Rename'), item('file', 'Duplicate'), item('folder', 'Move to'), rule, item('trash', 'Delete', { red: true })),
      div('padding-top:154px', link('Last, after a divider')))),

  'Giấu cách duy nhất để làm một việc quan trọng trong menu.': crop(h1('Invoice 1042'), p('Acme · $420 · Due May 3'), lines(90, 76),
    div('display:flex;gap:14px;align-items:flex-start', more(true), panel(260, item('pencil', 'Rename'), item('file', 'Duplicate'), item('box', 'Archive'), item('mail', 'Send invoice', { hl: true }))),
    problem('How do I send this invoice?')),

  // Accessibility
  'Dùng role `menu` và `menuitem`; trigger cho biết menu đang mở hay đóng.': crop(
    div('display:flex;flex-direction:column;gap:14px',
      row(more(true), link('aria-expanded="true"')),
      div('display:flex;gap:14px;align-items:flex-start', panel(250, item('pencil', 'Rename'), item('file', 'Duplicate', { hl: true }), item('upload', 'Export')),
        div('position:relative;flex:1;height:150px', layer('left:0;top:0', link('role="menu"')), layer('left:0;top:67px', link('role="menuitem"')))),
      speech('Duplicate, menu item, 2 of 3'))),

  'Phím mũi tên di chuyển giữa các mục, Enter chạy hành động, Esc đóng menu và trả focus về trigger.': crop(
    div('display:flex;gap:20px;align-items:flex-start',
      div('display:flex;flex-direction:column;gap:12px', more(true), panel(240, item('pencil', 'Rename'), item('file', 'Duplicate', { ring: true }), item('upload', 'Export'))),
      div('display:flex;flex-direction:column;gap:18px;padding-top:70px', keys('↑', '↓', '-Move'), keys('Enter', '-Run'), keys('Esc', '-Close, focus back')))),

  'Gõ một chữ cái sẽ chuyển tới mục tiếp theo bắt đầu bằng chữ cái đó.': crop(
    div('display:flex;gap:24px;align-items:flex-start',
      panel(250, item('box', 'Archive'), item('file', 'Duplicate'), item('folder', 'Move', { ring: true }), item('pencil', 'Rename'), item('share', 'Share')),
      div('display:flex;flex-direction:column;gap:14px;padding-top:80px', keys('M'), small('Focus jumps to “Move”')))),
}
