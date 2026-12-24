import { avatar, badge, btn, center, crop, div, h1, icon, keys, problem, small, speech, tag } from '../kit.mjs'
import { app, layer, mini, minis, outline, phoneBar, sidebar, webSide } from '../nav.mjs'
import { gap } from '../data.mjs'
import { ai, bars, caret, dots, fill, idea, mark, prompt, room, stop, tiny, tinyBox, tinyYou, tools, top, you } from '../ai.mjs'

const Q = you('How were sales in April?')
const A = 'Sales grew 12% in April. Most of the growth came from Hanoi.'
const src = (...t) => div('display:flex;gap:9px;align-items:center;flex-wrap:wrap', small('Sources:'), ...t.map((x) => badge(x, 'blue')))

export default {
  // Content
  'Hiện các prompt gợi ý trong empty state.': room(gap(10), center(mark(64), h1('Hello, Jane')), div('position:relative;display:flex;flex-direction:column;gap:12px;align-items:center', idea('How were sales in April?'), idea('Write an email to Acme'), idea('Find late invoices'), outline('inset:-12px 70px')), prompt()),
  'Gắn nhãn rõ cho câu trả lời của AI và hiện nguồn khi có dùng.': room(Q, ai(A, div('position:relative;align-self:flex-start', src('April report', 'Orders'), outline('inset:-8px -10px'))), tag('Name on top, sources below'), prompt()),
  'Có Copy, Regenerate và Feedback trên mỗi câu trả lời.': room(Q, ai(A, div('position:relative;align-self:flex-start', tools(), outline('inset:-6px -10px'))), prompt()),
  'Trình bày kết quả AI như sự thật đã được kiểm chứng.': room(Q, ai('Sales grew 12%. <b>This is 100% correct.</b>', div('align-self:flex-start', badge('Verified fact', 'ok'))), problem('I told my boss 12%.<br>The real number was 2%.'), prompt()),
  'Giấu model hoặc công cụ đã dùng.': room(top(''), Q, ai(A), problem('Which model said this?<br>Did it read our real orders?'), prompt()),
  'Mất lịch sử hội thoại khi tải lại trang.': crop(minis(mini('Before', { h: 330 }, tiny(tinyYou(), bars(90, 70, 84), tinyYou(44), bars(92, 60)), tinyBox('bottom:12px')), mini('After a reload', { h: 330 }, layer('left:0;right:0;top:110px;text-align:center;font-weight:700', 'Hello, Jane'), tinyBox('bottom:12px'))), problem('One hour of work is gone.')),

  // Accessibility
  'Thông báo câu trả lời mới một cách nhẹ nhàng, không đọc từng token.': room(Q, ai(A), tag('aria-live="polite"'), speech('OXU AI is answering'), speech('Answer ready. Sales grew 12% in April'), prompt()),
  'Ô nhập prompt luôn tới được bằng bàn phím.': room(Q, ai(A), keys('Tab', '-Go to the message box'), speech('Ask OXU AI, edit text'), prompt('', { focus: true })),
  'Giật focus trong lúc câu trả lời đang stream.': room(Q, div('outline:3px solid #006eee;outline-offset:8px;border-radius:8px', ai('Sales grew 12% in')), problem('I was typing my next question.<br>The focus jumped up to the answer.'), prompt('And how about M')),
  'Chỉ dùng màu để phân biệt tin nhắn người dùng và AI.': room(...[['#e8f2ff', 'How were sales in April?'], ['#eaf7e4', 'Sales grew 12% in April.'], ['#e8f2ff', 'And in Hanoi?'], ['#eaf7e4', 'Hanoi grew 20%.']].map(([c, t]) => div(`background:${c};border-radius:12px;padding:13px 16px`, t)), problem('Same place, same shape.<br>Which ones are mine?'), prompt()),

  // Visual design
  'Tách rõ tin nhắn người dùng và tin nhắn AI.': room(Q, ai(A), you('And in Hanoi?'), ai('Hanoi grew 20%.'), div('display:flex;justify-content:space-between', tag('AI: left, with a name'), tag('You: right, in blue')), prompt()),
  'Trạng thái đang nghĩ / đang stream rõ ràng.': room(Q, small('First: thinking'), ai('', div('display:flex;gap:12px;align-items:center;color:#5a626b;font-size:18px', dots, 'Reading your orders')), small('Then: writing'), ai(`Sales grew 12% in April. Most of${caret}`), prompt('', { right: stop })),
  'Animation quá nhiều cho chữ hoặc avatar.': room(Q, div('position:relative;height:210px', ...[[0, 16, -14, 0.2], [26, 0, 10, 0.35], [10, 34, -4, 1]].map(([l, t, r, o]) => layer(`left:${l}px;top:${t}px;transform:rotate(${r}deg);opacity:${o}`, mark(76))), ...'Sales grew 12% in April'.split(' ').map((w, i) => layer(`left:${125 + (i % 3) * 122}px;top:${[26, 8, 40, 118, 92, 130][i]}px;font-size:${[30, 22, 36, 24, 32, 20][i]}px;font-weight:700;transform:rotate(${[-9, 7, 12, -6, 10, -12][i]}deg)`, w))), problem('Everything jumps. I can’t read it.'), prompt()),
  'Để các nút hành động tranh giành với câu trả lời.': room(Q, ai('Sales grew 12% in April.', div('display:grid;grid-template-columns:1fr 1fr;gap:10px', btn('Copy', 'primary', 'sm'), btn('Try again', 'red', 'sm'), btn('Good', 'primary', 'sm'), btn('Bad', 'red', 'sm'))), problem('The buttons are louder than the answer.'), prompt()),

  // Layout & positioning
  'Ô nhập prompt cố định ở dưới cùng.': room(Q, ai(A), you('And in Hanoi?'), ai('Hanoi grew 20%.'), tag('Always here, also when you scroll'), prompt('', { style: 'outline:2.5px dashed #7427c4;outline-offset:6px' })),
  'Chỉ tự cuộn khi người dùng đang ở cuối.': crop(minis(mini('Jane is at the end', { h: 330 }, tiny(tinyYou(), bars(90, 70, 84, 92, 60, 88)), layer('left:50%;bottom:70px;margin-left:-20px', icon('down', 40, '#7427c4')), tinyBox('bottom:12px')), mini('Jane reads above', { h: 330 }, tiny(bars(90, 70, 84, 92), tinyYou(), bars(88, 60)), layer('left:50%;bottom:70px;margin-left:-17px', icon('lock', 34, '#7427c4')), tinyBox('bottom:12px'))), div('display:flex;justify-content:space-between', tag('Follow new text'), tag('Stay in place'))),
  'Desktop hiện lịch sử hội thoại trong side panel.': webSide(sidebar(['plus|New chat', '#Today', '*April sales', 'Email to Acme', '#Yesterday', 'Late invoices', 'Team plan'], { extra: outline('left:6px;right:6px;top:102px;height:266px') }), Q, ai('Sales grew 12% in April.', tools({ words: false })), fill, prompt()),
  'Để ô nhập xê dịch khi nội dung đang stream.': crop(minis(mini('Second 1', { h: 330 }, tiny(tinyYou(), bars(90)), tinyBox('top:96px')), mini('Second 3', { h: 330 }, tiny(tinyYou(), bars(90, 70, 84, 92, 60, 88)), tinyBox('top:220px'))), problem('I tried to press the box. It moved away.')),
  'Ép layout sidebar của desktop lên mobile.': app(phoneBar(), layer('left:0;top:0;bottom:0;width:190px;background:#f8f9fb;border-right:1.5px solid #e3e6ea;padding:16px 14px;display:flex;flex-direction:column;gap:18px;font-size:17px', '<b>Chats</b>', ...['April sales', 'Email to Acme', 'Late invoices', 'Team plan'].map((t) => `<span>${t}</span>`)), layer('left:206px;right:12px;top:18px;display:flex;flex-direction:column;gap:12px;font-size:18px;line-height:1.4', '<b>OXU AI</b>', 'Sales<br>grew 12%<br>in April.<br>Most of<br>the growth<br>came from', problem('There is no<br>room left for<br>the answer.'))),
}
