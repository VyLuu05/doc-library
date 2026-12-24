import { badge, btn, code, crop, div, h1, h2, icon, problem, small, speech, tag } from '../kit.mjs'
import { layer, mini, minis, scrollbar } from '../nav.mjs'
import { gap } from '../data.mjs'
import { notice } from '../feedback.mjs'
import { ai, bars, caret, dots, mark, prompt, room, round, show, stop, tiny, tinyBox, tinyYou, tools, you } from '../ai.mjs'

const Q = you('Plan the May meeting')
const P = prompt('', { right: stop })
const li = (...t) => t.map((x) => `<div>• ${x}</div>`).join('')
const src = (...rows) => div('background:#0f1720;color:#e6edf3;border-radius:10px;overflow:hidden', div('display:flex;justify-content:space-between;padding:8px 15px;background:#1d2833;font-size:15px;font-weight:600', '<span>JavaScript</span>', '<span>Copy</span>'), div('padding:13px 15px;font:500 17px/1.6 ui-monospace,Menlo,monospace;white-space:pre', rows.join('\n')))
const word = (t, l, y, s, r) => layer(`left:${l}px;top:${y}px;font-size:${s}px;font-weight:700;transform:rotate(${r}deg)`, t)
const arrow = (style) => layer(style, round('down', { size: 38, bg: '#006eee' }))

export default {
  // Content
  'Hiển thị Markdown dần dần (tiêu đề, danh sách, code).': room(Q, ai('', h2('May meeting') + `<div style="font-size:19px;line-height:1.5"><b>Before</b>${li('Book a room', 'Send the plan')}<b>On the day</b>${li(`Start at 9${caret}`)}</div>`), tag('Titles and lists look right from the first word'), P),
  'Có Stop generating bất cứ lúc nào.': room(Q, ai(`First, book a room for 12 people. Then send the plan to the team and${caret}`), tag('Always there while the AI writes'), prompt('', { right: show(`<b style="font-size:17px">Stop</b>${stop}`, '-6px -9px') })),
  'Giữ phần kết quả đã có nếu stream bị dừng hoặc lỗi.': room(Q, ai('First, book a room for 12 people. Then send the plan to the team and', div('display:flex;gap:12px;align-items:center', badge('Stopped'), btn('Continue', 'outline', 'sm'))), tag('The first part stays. Go on when you want'), prompt()),
  'Giấu câu trả lời cho tới khi xong hẳn.': room(Q, ai('', div('display:flex;gap:12px;align-items:center;font-size:18px;color:#5a626b', dots, '40 seconds')), problem('It has the first words already.<br>Why can’t I read them?'), P),
  'Bỏ phần kết quả đã có khi lỗi.': room(Q, ai('', notice('bad', 'Connection lost', 'The answer was removed.')), problem('I was reading it!<br>Half of the plan was already there.'), prompt()),

  // Behavior
  'Chỉ tự cuộn khi người dùng đang ở cuối.': crop(minis(mini('Jane is at the end', { h: 330 }, tiny(tinyYou(), bars(90, 70, 84, 92, 60, 88)), layer('left:50%;bottom:70px;margin-left:-20px', icon('down', 40, '#7427c4')), scrollbar(74), tinyBox('bottom:12px;right:20px')), mini('Jane reads above', { h: 330 }, tiny(bars(90, 70, 84, 92), tinyYou(), bars(88, 60)), layer('left:50%;bottom:70px;margin-left:-17px', icon('lock', 34, '#7427c4')), scrollbar(20), tinyBox('bottom:12px;right:20px'))), div('display:flex;justify-content:space-between', tag('Follow new text'), tag('Stay in place'))),
  'Hiện nút Jump to latest khi người dùng cuộn lên.': room(Q, ai('First, book a room for 12 people.', bars(96, 88, 92, 60)), div('align-self:center', show(`<span style="display:inline-flex;gap:9px;align-items:center;background:#0b0c0e;color:#fff;border-radius:22px;padding:9px 18px;font-size:17px;font-weight:600">${icon('down', 19, '#fff')}Jump to latest</span>`)), P),
  'Bật Copy và các hành động khi stream xong.': room(small('Still writing'), ai(`First, book a room for 12${caret}`), small('Done'), ai('First, book a room for 12 people. Then send the plan.', div('align-self:flex-start', show(tools(), '-6px -10px'))), prompt()),
  'Ép cuộn khi người dùng đang đọc phần phía trên.': crop(minis(mini('Jane reads line 1', { h: 330 }, tiny(tinyYou(), '<b style="font-size:16px">1. Book a room</b>', bars(90, 70, 84, 92)), scrollbar(4), tinyBox('bottom:12px;right:20px')), mini('One second later', { h: 330 }, tiny(bars(84, 92, 60, 88, 76), '<b style="font-size:16px">14. Say thank you</b>'), scrollbar(72), tinyBox('bottom:12px;right:20px'))), problem('I was reading line 1!<br>It pulls me down again and again.')),
  'Để layout nhảy khi token tới.': crop(minis(mini('Second 1', { h: 330 }, tiny(tinyYou(), mark(28), bars(90), layer('left:14px;top:134px;width:90px;height:36px;border-radius:8px;background:#006eee;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600', 'Send'))), mini('Second 2', { h: 330 }, tiny(tinyYou(), mark(28), bars(90, 84, 92, 70, 88, 94), layer('left:14px;top:262px;width:90px;height:36px;border-radius:8px;background:#006eee;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600', 'Send')))), problem('Every new word pushes the button away.')),

  // Accessibility
  'Thông báo khi bắt đầu và khi xong, không đọc từng token.': room(Q, ai('First, book a room for 12 people. Then send the plan.'), speech('OXU AI is writing'), speech('Answer ready'), tag('Two messages, not two hundred'), prompt()),
  'Tôn trọng reduced motion cho con trỏ hoặc hiệu ứng gõ chữ.': crop(h1('Two settings'), minis(mini('Normal', { h: 200 }, layer('left:18px;right:14px;top:26px;font-size:18px;line-height:1.5', `First, book a room for${caret}`), layer('left:18px;bottom:18px', small('Word by word'))), mini('Less motion', { h: 200 }, layer('left:18px;right:14px;top:26px;font-size:18px;line-height:1.5', 'First, book a room for 12 people.'), layer('left:18px;bottom:18px', small('Full lines, no blinking')))), code('@media (prefers-reduced-motion: reduce)')),
  'Dùng live region đọc từng token.': room(Q, ai(`First, book a${caret}`), speech('First'), speech('First, book'), speech('First, book a'), problem('It starts again with every word!'), P),

  // Visual design
  'Con trỏ hoặc chỉ báo nhẹ trong lúc stream.': room(Q, ai(`First, book a room for 12 people. Then send the plan to the team and${caret}`), tag('One thin line shows it is still writing'), P),
  'Code block dễ đọc ngay khi đang được dựng.': room(you('Write code to add tax'), ai('', src('function addTax(price) {', '  const tax = price * 0.1', `  return price${caret}`)), tag('The code box is there from the first line'), P),
  'Animation quá nhiều cho token.': room(Q, div('position:relative;height:220px', word('First,', 0, 20, 34, -14), word('book', 130, 0, 22, 10), word('a', 216, 60, 46, 16), word('room', 290, 10, 38, -8), word('for', 440, 70, 24, 18), word('12', 40, 120, 52, 9), word('people', 170, 140, 30, -12), word('soon', 350, 130, 40, 7)), problem('The words fly around.<br>I only want to read them.'), P),
}
