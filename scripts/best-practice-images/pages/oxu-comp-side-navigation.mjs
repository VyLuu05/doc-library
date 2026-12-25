import { browser, code, crop, div, h1, icon, keys, lines, problem, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { entries, layer, note, outline, sidebar } from '../nav.mjs'

const panel = (w, ...c) => div(`width:${w}px;flex:none;background:#f8f9fb;border:1.5px solid #e3e6ea;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px;position:relative`, ...c)
const titled = (w, title, ...c) => div(`width:${w}px;flex:none;display:flex;flex-direction:column;gap:8px`, `<b style="font-size:19px">${title}</b>`, panel(w, ...c))
const main = (title) => [h1(title), lines(92, 80, 88)]
const groupRow = (label, open) => div('height:42px;display:flex;align-items:center;gap:12px;padding:0 12px;font-size:18px;white-space:nowrap;border-radius:8px', icon('users', 23, '#4a525a'), `<b style="flex:1;font-weight:500">${label}</b>`, icon(open ? 'down' : 'chevron', 20, '#4a525a'))

const apps = ['#Apps', 'grid|Overview', 'users|Members', 'box|Keys', '-', '#Settings', 'gear|Settings']
const keyApp = ['#Apps', 'grid|Overview', 'lock|Keys', 'file|Logs', '-', '#Settings', 'gear|Settings']
const cseApp = ['#Apps', 'grid|Overview', 'shield|Policies', 'file|Logs', '-', '#Settings', 'gear|Settings']
const rail = ['home|Home', 'users|Members', 'card|Billing', 'chart|Reports', 'gear|Settings']

const skipBar = div('height:58px;flex:none;display:flex;align-items:center;gap:26px;padding:0 20px;border-bottom:1.5px solid #e3e6ea;background:#fff',
  `<span style="background:#0058c2;color:#fff;font-weight:600;font-size:18px;padding:9px 16px;border-radius:8px;outline:3px solid #006eee;outline-offset:3px">Skip to content</span>`,
  tag('First Tab stop'))

export default {
  // Nhất quán
  'Giữ cùng thứ tự mục trên mọi ứng dụng OXU (Apps trước, Settings sau cùng).': crop(
    div('display:flex;gap:24px', titled(251, 'Key Management', entries(keyApp, { h: 42, size: 18 })), titled(251, 'Google CSE', entries(cseApp, { h: 42, size: 18 }))),
    gap(2), tag('Apps first, Settings last, in every app')),
  'Chỉ một mục active mỗi lúc.': browser(layer('inset:0;display:flex',
    sidebar(['#Apps', 'grid|Overview', '*users|Members', 'box|Keys', '-', '#Settings', 'gear|Settings'], { width: 220 }),
    div('flex:1;min-width:0;display:flex;flex-direction:column;gap:18px;padding:28px 24px', ...main('Members'), gap(6), tag('One active item')))),
  'Ghi nhớ trạng thái thu gọn hoặc mở rộng cho từng người dùng.': crop(
    div('display:flex;justify-content:space-between;gap:16px',
      ...['Jane, Monday: collapses it', 'Jane, Tuesday: still collapsed'].map((t) => div('width:255px;flex:none', div('height:330px;position:relative;border:4px solid #8e9ba8;border-radius:20px;overflow:hidden;background:#fff;display:flex', sidebar(rail, { collapsed: true }), div('flex:1;padding:20px 14px', lines(90, 70, 85))), `<div style="text-align:center;font-weight:600;font-size:18px;margin-top:10px">${t}</div>`))),
    gap(2), tag('Saved per user, not per visit')),

  // Cấu trúc
  'Lồng nhiều cấp hơn template cho phép.': crop(
    h1('Team & access'),
    panel(300, entries(['users|Team & access', '>Members', '>>Roles', '>>>Permissions', '>>>>Custom rules', '>>>>>Exceptions'], { h: 42, size: 18 })),
    gap(4), problem('Six levels deep. Where am I?')),
  'Dùng icon không nhãn, trừ trong app rail khi thu gọn.': browser(layer('inset:0;display:flex',
    sidebar(rail, { width: 208, opts: { collapsed: true } }),
    div('flex:1;min-width:0;display:flex;flex-direction:column;gap:18px;padding:28px 24px', ...main('Reports'), gap(6), problem('Which icon is Billing?')))),

  // Accessibility
  'Bọc điều hướng trong navigation landmark có tên truy cập được (ví dụ “Main”).': crop(
    div('position:relative;width:300px', panel(300, entries(apps, { h: 42, size: 18 })), outline('inset:-8px')),
    gap(6), code('<nav aria-label="Main">'), speech('Main, navigation landmark')),
  'Đánh dấu trang hiện tại bằng trạng thái “current page” truy cập được.': crop(
    div('position:relative;width:300px', panel(300, entries(['grid|Overview', '*users|Members', 'box|Keys'], { h: 42, size: 18 })), outline('left:2px;top:57px;width:296px;height:46px')),
    gap(6), code('<a aria-current="page">Members</a>'), speech('Members, link, current page')),
  'Nhóm mở rộng được cho biết trạng thái mở rộng và mở được bằng Enter hoặc Space.': crop(
    panel(300, groupRow('Team & access', true), entries(['>Members', '>Groups', '>Roles'], { h: 36, size: 17 })),
    code('<button aria-expanded="true">'), speech('Team & access, button, expanded'), keys('Enter', '-or', 'Space', '-Toggle it')),
  'Thêm link Skip to content trước phần điều hướng.': browser(layer('inset:0;display:flex;flex-direction:column', skipBar,
    div('flex:1;display:flex;min-height:0', sidebar(apps, { width: 200 }),
      div('flex:1;min-width:0;display:flex;flex-direction:column;gap:18px;padding:28px 24px', ...main('Overview'), gap(6), small('Skips the menu and lands here')))))
}
