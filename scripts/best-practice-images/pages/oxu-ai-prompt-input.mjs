import { code, crop, div, h1, icon, keys, lines, problem, small, speech, tag } from '../kit.mjs'
import { app, layer, mini, minis, outline, phoneBar } from '../nav.mjs'
import { gap } from '../data.mjs'
import { notice } from '../feedback.mjs'
import { ai, attach, bars, file, files, fill, prompt, room, round, send, show, stop, tiny, tinyBox, tinyYou, top, you } from '../ai.mjs'

const hi = (...c) => crop(h1('What can I do for you?'), fill, ...c)
const long = 'Write an email to Acme.<br>Say thank you for the order.<br>Tell them it ships on Friday.<br>Ask for the new address.<br>Offer help with setup.<br>Keep it short and kind.'

export default {
  // Content
  'Placeholder hữu ích, cho thấy người dùng có thể hỏi gì.': hi(tag('Shows what a good question looks like'), prompt('', { hint: 'Ask about sales, orders or your team' })),
  'Tệp đính kèm hiện thành chip có nút xoá.': hi(tag('Press × to remove a file'), prompt('Compare these two', { above: files(file('April.pdf'), file('May.pdf')) })),
  'Hiện giới hạn (dung lượng, loại file, độ dài) ngay từ đầu.': hi(prompt(), div('position:relative;margin-top:-6px;padding-left:4px', small('PDF, Word or Excel, up to 10 MB. 4,000 letters at most.'), outline('inset:-5px -4px'))),
  'Dùng placeholder làm chỉ dẫn duy nhất.': hi(minis(mini('Before', { h: 150 }, tinyBox('top:48px', 'PDF, 10 MB max')), mini('After one letter', { h: 150 }, tinyBox('top:48px;color:#0b0c0e', 'H'))), problem('What was the file limit?<br>The words are gone now.'), prompt('H', { focus: true })),
  'Âm thầm bỏ tệp đính kèm quá lớn.': room(you('Read big-report.pdf, please'), ai('I don’t see a file. Can you add it?'), problem('I added it twice! Is it too big?<br>Nobody tells me.'), prompt()),

  // Behavior
  'Enter để gửi, Shift+Enter để xuống dòng.': hi(div('display:flex;flex-direction:column;gap:16px', keys('Enter', '-Send'), keys('Shift', 'Enter', '-New line')), prompt('Hello Acme,<br>', { focus: true })),
  'Tự giãn tới khoảng 6 dòng, sau đó cuộn.': crop(h1('Write a message'), fill, tag('Grows to 6 lines, then scrolls inside'), div('position:relative', prompt(long, { focus: true }), layer('right:9px;top:14px;height:158px;width:8px;border-radius:4px;background:#eceff2', layer('left:0;right:0;bottom:0;height:70%;border-radius:4px;background:#8e9ba8')))),
  'Giữ bản nháp nếu gửi thất bại.': hi(notice('bad', 'Not sent. You are offline', 'Your message is still here.', { action: 'Try again' }), prompt('Write an email to Acme about the May order', { focus: true })),
  'Gửi bằng Enter khi đang gõ bằng bộ gõ (IME composition).': room(small('Jane types “Xin chào” and presses Enter to pick the word'), keys('Enter'), you('Xin cha'), ai('Sorry, I don’t understand “Xin cha”.'), problem('I was not done with the word!'), prompt()),
  'Xoá prompt trước khi yêu cầu thành công.': hi(notice('bad', 'Not sent. You are offline'), problem('My long message was in this box.<br>Now it is empty.'), prompt('', { focus: true })),

  // Accessibility
  'Ô nhập có nhãn nhìn thấy được hoặc nhãn truy cập được.': hi(code('<label for="ask">Ask OXU AI</label>', '<textarea id="ask">'), speech('Ask OXU AI, edit text'), '<b style="margin-bottom:-8px">Ask OXU AI</b>', prompt('', { hint: 'For example: how were sales in April?', focus: true })),
  'Nút Send, Attach và Stop có tên truy cập được.': room(...[[attach, 'Attach a file'], [send, 'Send message'], [stop, 'Stop writing']].map(([b, t]) => div('display:flex;gap:16px;align-items:center', b, div('flex:1', speech(`${t}, button`)))), tag('aria-label="Send message"'), prompt()),
  'Nút chỉ có icon mà không có nhãn hoặc tooltip.': hi(speech('Button'), speech('Button'), speech('Button'), problem('Three buttons with no name.<br>Which one sends?'), prompt('', { mid: round('grid', { bg: '#eef1f4', color: '#33393f' }) })),

  // Layout & positioning
  'Ô nhập cố định ở dưới cùng của chat.': room(you('How were sales in April?'), ai('Sales grew 12% in April.'), you('And in Hanoi?'), ai('Hanoi grew 20%.'), tag('The chat scrolls. This box stays'), prompt('', { style: 'outline:2.5px dashed #7427c4;outline-offset:6px' })),
  'Send bên phải, Attach bên trái.': hi(div('display:flex;justify-content:space-between', tag('Left: add a file'), tag('Right: send')), prompt('Compare these two', { left: show(attach, '-6px'), right: show(send, '-6px') })),
  'Để bàn phím che ô nhập trên mobile.': app(phoneBar('burger', 'OXU AI'), you('How were sales?'), ai('Sales grew 12%.'), problem('I can’t see what I write.'), layer('left:0;right:0;bottom:0;height:236px;background:#d5dae0;padding:12px 8px;display:flex;flex-direction:column;gap:11px;z-index:3', ...['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r) => div('display:flex;justify-content:center;gap:6px', ...[...r].map((k) => `<span style="width:31px;height:44px;border-radius:6px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:19px">${k}</span>`))), div('height:44px;border-radius:6px;background:#fff;margin:0 74px;display:flex;align-items:center;justify-content:center;font-size:16px', 'space'))),
  'Để các control xê dịch khi ô nhập giãn ra.': crop(minis(mini('One line', { h: 330 }, tiny(tinyYou(), bars(90, 70)), layer('left:12px;right:12px;bottom:12px;height:92px;border:1.5px solid #aab4bf;border-radius:12px;padding:10px;font-size:16px;box-sizing:border-box', 'Hello', layer('left:10px;bottom:9px', round('plus', { size: 32, bg: '#eef1f4', color: '#33393f' })), layer('right:10px;bottom:9px', round('up', { size: 32 })))), mini('Four lines', { h: 330 }, tiny(tinyYou(), bars(90, 70)), layer('left:12px;right:12px;bottom:12px;height:170px;border:1.5px solid #aab4bf;border-radius:12px;padding:10px 10px 10px 54px;font-size:16px;line-height:1.5;box-sizing:border-box', 'Hello Acme,<br>thank you for<br>your order.<br>It ships', layer('left:10px;top:10px', round('up', { size: 32 })), layer('right:10px;bottom:9px', round('plus', { size: 32, bg: '#eef1f4', color: '#33393f' }))))), problem('Where did Send go?')),
}
