import { between, card, code, crop, div, field, h1, keys, lines, problem, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { mini, minis } from '../nav.mjs'

/** Segments; prefix * = selected, ! = focused. */
const seg = (items, { h = 52, size = 19, style = '', equal = true } = {}) => `<div style="display:flex;background:#e9edf2;border-radius:11px;padding:5px;gap:4px;${style}">${items.map((t) => {
  const on = t.includes('*'), focus = t.includes('!')
  return `<span style="${equal ? 'flex:1;' : 'padding:0 14px;'}height:${h}px;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:${size}px;white-space:nowrap;${on ? 'background:#fff;color:#0058c2;font-weight:600;box-shadow:0 1px 4px rgba(0,0,0,.2);' : 'color:#3f444a;'}${focus ? 'outline:3px solid #006eee;outline-offset:2px;' : ''}">${t.replace(/^[*!]+/, '')}</span>`
}).join('')}</div>`
const bars = (...hs) => div('display:flex;align-items:flex-end;gap:18px;height:190px;border-bottom:2px solid #cdd3d9;padding:0 12px', ...hs.map((h) => `<i style="flex:1;height:${h}%;background:#7fb5f5;border-radius:6px 6px 0 0"></i>`))
const list = (...rows) => div('display:flex;flex-direction:column;gap:14px', ...rows.map(([a, b]) => between(`<b>${a}</b>`, small(b))))

export default {
  // Options
  'Chỉ giữ một segment được chọn mỗi lúc.': crop(h1('Sales'), seg(['Day', '*Week', 'Month']), bars(40, 62, 48, 80, 70, 30, 24), tag('Pick one and the last one turns off')),
  'Dùng cho các view liên quan chặt chẽ của cùng một nội dung.': crop(h1('Tasks'), minis(mini('List', { h: 300, style: 'padding:14px;' }, seg(['*List', 'Board'], { h: 34, size: 16 }), '<div style="height:18px"></div>', ...['Write brief', 'Draw screens', 'Test with users'].map((t) => `<div style="border-bottom:1.5px solid #e3e6ea;padding:9px 2px;font-size:16px">${t}</div>`)),
    mini('Board', { h: 300, style: 'padding:14px;' }, seg(['List', '*Board'], { h: 34, size: 16 }), '<div style="height:18px"></div>', div('display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:15px;line-height:1.3', ...['Write brief', 'Draw screens', 'Test with users'].map((t) => `<div style="border:1.5px solid #dbe0e5;border-radius:8px;padding:10px">${t}</div>`)))), tag('Same three tasks, two ways to see them')),
  'Giữ độ dài nhãn tương đương nhau.': crop(h1('Orders'), seg(['*Open', 'Paid', 'Sent']), list(['Order 1042', 'Acme · $420'], ['Order 1041', 'Globex · $96'], ['Order 1040', 'Initech · $75']), gap(2), tag('4 letters each: Open, Paid, Sent')),
  'Cho phép nhiều segment được chọn cùng lúc.': crop(h1('Sales'), seg(['*Day', '*Week', 'Month']), bars(40, 62, 48, 80, 70, 30, 24), problem('Is this chart by day or by week?')),
  'Dùng quá 5 segment; trên mobile dùng ít hơn.': crop(h1('Sales'), seg(['Day', 'Week', '2 wks', '*Month', 'Qtr', 'Half', 'Year', 'All'], { size: 15 }), bars(40, 62, 48, 80, 70, 30, 24), problem('Eight tiny choices. I keep hitting the wrong one.')),

  // Right component
  'Dùng để điều hướng giữa các section không liên quan; hãy dùng Tabs.': crop(h1('Acme'), seg(['*Billing', 'Team', 'Security']), card('<b>Current plan</b>', small('Team, $48 a month'), lines(90, 70)), problem('I thought these were three views of my bill.')),
  'Dùng thay cho radio button trong form.': crop(h1('Delivery'), field('Address', '12 Oak Street'), '<b style="font-size:18px">Speed</b>', seg(['Standard', '*Express', 'Same day']), gap(2), problem('Did I answer this, or just change the view?')),

  // Accessibility
  'Thông báo segment đang chọn (`aria-pressed` hoặc `aria-selected`).': crop(h1('Sales'), seg(['Day', '*Week', 'Month']), code('<button aria-pressed="false">Day</button>', '<button aria-pressed="true">Week</button>'), speech('Week, button, pressed')),
  'Phím mũi tên di chuyển giữa các segment.': crop(h1('Sales'), small('Before'), seg(['*!Day', 'Week', 'Month']), keys('→', '-Next segment'), small('After'), seg(['Day', '*!Week', 'Month'])),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Sales'), seg(['*Day', '!Week', 'Month']), gap(6), keys('Tab', '-Go to the control'), keys('Enter', '-or', 'Space', '-Choose the segment'), tag('The blue ring shows where you are')),
}
