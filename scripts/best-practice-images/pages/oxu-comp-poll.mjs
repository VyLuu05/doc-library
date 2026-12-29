import { card, code, crop, div, h2, icon, keys, problem, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { outline } from '../nav.mjs'

const dot = (on) => `<span style="width:26px;height:26px;border-radius:50%;flex:none;border:2px solid ${on ? '#006eee' : '#66717d'};background:${on ? 'radial-gradient(circle,#006eee 0 6px,#fff 7px)' : '#fff'}"></span>`
/** One answer row. `on` = chosen, `ring` = keyboard focus. */
const opt = (t, { on = false, ring = false, style = '' } = {}) =>
  div(`display:flex;align-items:center;gap:14px;min-height:46px;border:${on ? '2px solid #006eee;background:#f3f8ff' : '1.5px solid #cdd3d9'};border-radius:10px;padding:0 16px;font-size:20px;${on ? 'font-weight:600;' : ''}${style}`, dot(on), `<span style="line-height:1.3">${t}</span>`).replace('<div style="', ring ? '<div class="ring" style="' : '<div style="')
const q = (t) => `<b style="font-size:23px;line-height:1.3;display:block;margin-bottom:2px">${t}</b>`
const poll = (question, ...options) => card(question ? q(question) : '', div('display:flex;flex-direction:column;gap:12px', ...options.map((o) => (o.startsWith('<') ? o : opt(o)))))
/** Result row: label, percent, bar. */
const res = (t, pct, on = false) => div(`display:flex;flex-direction:column;gap:6px;border:${on ? '2px solid #006eee;background:#f3f8ff' : '1.5px solid #cdd3d9'};border-radius:10px;padding:9px 16px 11px;font-size:19px`,
  div('display:flex;justify-content:space-between;align-items:center;gap:10px', `<span style="display:flex;align-items:center;gap:8px;${on ? 'font-weight:600' : ''}">${on ? icon('check', 20, '#0b0c0e') : ''}${t}</span>`, `<b>${pct}%</b>`),
  `<div style="height:10px;border-radius:5px;background:#e3e8ed;overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:#006eee"></i></div>`)

export default {
  // Lựa chọn
  'Dùng 2–6 lựa chọn để poll tập trung.': crop(poll('Which feature should we build next?', 'Dark mode', 'Offline mode', 'Export to PDF', 'Calendar sync'), gap(4), tag('4 options: focused')),
  'Thêm lựa chọn “Not applicable” hoặc “Not sure” để giảm câu trả lời không chính xác.': crop(poll('Is the new dashboard faster?', 'Yes', 'No', `<div style="position:relative">${opt('Not sure')}${outline('inset:-5px')}</div>`), gap(4), tag('Unsure people get an honest answer')),

  // Câu hỏi
  'Giữ câu hỏi và câu trả lời ngắn gọn.': crop(poll('How often do you use OXU?', 'Daily', 'Weekly', 'Monthly', 'Never'), gap(4), tag('One short question, one-word answers')),
  'Viết câu hỏi trung lập, không dẫn dắt người dùng.': crop(poll('How easy was it to find your invoices?', 'Very easy', 'Easy', 'Hard', 'Very hard'), gap(4), tag('Neutral question, balanced answers')),
  'Đăng poll không có tiêu đề hoặc câu hỏi.': crop(poll('', 'Daily', 'Weekly', 'Monthly'), gap(6), problem('What am I voting on?')),
  'Dùng câu chữ mơ hồ hoặc khó hiểu.': crop(poll('Do you not dislike the new thing?', 'Sort of', 'Maybe not', 'Other stuff'), gap(6), problem('I can’t tell what it is asking.')),

  // Accessibility
  'Nhóm các lựa chọn trong `fieldset` với câu hỏi làm `legend`.': crop(div('position:relative', poll('Which feature next?', 'Dark mode', 'Offline mode', 'Calendar sync'), outline('inset:-10px')), gap(6), code('<fieldset><legend>Which feature next?</legend>'), speech('Which feature next? Offline mode, radio button, 2 of 3')),
  'Thông báo kết quả sau khi chọn câu trả lời.': crop(div('display:flex;flex-direction:column;gap:12px', q('Which feature should we build next?'), res('Dark mode', 54, true), res('Offline mode', 31), res('Calendar sync', 15)), gap(2), tag('role="status"'), speech('You chose Dark mode. Dark mode 54 percent')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(div('display:flex;flex-direction:column;gap:14px;padding:4px 8px 0', q('Which feature next?'), opt('Dark mode'), opt('Offline mode', { ring: true }), opt('Calendar sync')), gap(6), keys('Tab', '-Go to the poll'), keys('Enter', '-or', 'Space', '-Choose')),
}
