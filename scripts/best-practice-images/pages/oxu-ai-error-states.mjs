import { alert, btn, code, crop, div, h1, icon, problem, speech, tag } from '../kit.mjs'
import { outline } from '../nav.mjs'
import { gap } from '../data.mjs'
import { notice } from '../feedback.mjs'
import { ai, bars, model, prompt, room, you, show } from '../ai.mjs'

const Q = you('Write a report about April')
const acts = (...c) => div('display:flex;gap:10px;flex-wrap:wrap', ...c)
const b = (t, kind = 'outline', cls = 'sm') => btn(t, kind, cls.includes('sm') ? cls : `sm ${cls}`)
const fail = (title, text, ...btns) => ai('', notice('bad', title, text) + (btns.length ? acts(...btns) : ''))

export default {
  // Content
  'Nói rõ cái gì thất bại và người dùng làm được gì: thử lại, chờ, hoặc đổi yêu cầu.': room(Q, fail('The report was not finished', 'The answer took too long. Try again, or ask for a shorter report.', b('Try again', 'primary'), b('Ask for a shorter one')), prompt()),
  'Thông báo riêng cho giới hạn yêu cầu, hết thời gian, bị chặn vì chính sách và lỗi mạng.': crop(h1('Four problems, four messages'), notice('warn', 'You sent many messages', 'You can write again at 2:15 PM.'), notice('bad', 'The answer took too long', 'Try again or ask for less.'), notice('info', 'OXU AI can’t help with this', 'Read what you can ask.'), notice('bad', 'You are offline', 'Check your internet and try again.')),
  'Giữ nguyên prompt và phần kết quả đã có.': room(Q, ai('Sales grew 12% in April. Most of the growth came from Hanoi. In May we', notice('bad', 'The answer stopped here', '') + acts(b('Continue', 'primary'))), tag('Your question and the first part stay'), prompt()),
  'Dùng một câu "Something went wrong" chung cho mọi trường hợp.': room(Q, fail('Something went wrong', ''), you('Try again please'), fail('Something went wrong', ''), problem('What went wrong? What do I do now?'), prompt()),
  'Hiện mã lỗi thô của nhà cung cấp.': room(Q, ai('', div('background:#f1f3f6;border-radius:10px;padding:15px;font:500 16px/1.55 ui-monospace,Menlo,monospace;color:#33393f;white-space:pre', '{"error":{"type":"overloaded_error",\n "code":529,"req":"req_01A9x"}}')), problem('I don’t speak this language.'), prompt()),
  'Đổ lỗi cho người dùng khi bị chặn vì chính sách.': room(you('How do I open a locked door?'), fail('You broke the rules', 'Your bad request was reported.'), problem('I lost the key to my own office!'), prompt()),

  // Recovery
  'Có Retry với cùng prompt.': room(Q, fail('The answer took too long', 'Your question is saved.', show(b('Try again', 'primary'))), tag('Sends “Write a report about April” again'), prompt()),
  'Với giới hạn yêu cầu, cho biết khi nào thử lại được.': room(Q, ai('', notice('warn', 'You sent 50 messages this hour', 'You can write again <b>at 2:15 PM</b>, in 12 minutes.')), prompt('', { hint: 'You can write again at 2:15 PM', right: icon('clock', 30, '#5a626b') })),
  'Có hướng khác, như model khác hoặc yêu cầu ngắn hơn.': room(Q, fail('Advanced is very busy now', 'You can:', b('Use Fast', 'primary'), b('Ask for less'), b('Try later')), tag('Another way to finish the job'), prompt()),
  'Tự thử lại không ngừng.': room(Q, ai('', ...[div('display:flex;flex-direction:column;gap:9px', ...['Trying again (41)', 'Trying again (42)', 'Trying again (43)'].map((t) => div('display:flex;gap:12px;align-items:center;border:1.5px solid #cdd3d9;border-radius:10px;padding:11px 14px', icon('retry', 23, '#5a626b'), t)))]), problem('It never stops, and I can’t stop it.'), prompt()),
  'Bỏ prompt sau khi thất bại.': room(ai('', notice('bad', 'Your message was not sent', 'Write it again.')), gap(10), problem('I wrote for 10 minutes.<br>Now the box is empty.'), prompt('', { focus: true })),

  // Accessibility
  'Thông báo lỗi bằng `role="alert"`.': room(Q, fail('The answer took too long', 'Your question is saved.', b('Try again', 'primary')), tag('role="alert"'), speech('Alert: The answer took too long'), prompt()),
  'Chỉ chuyển focus tới Retry khi lỗi chặn người dùng.': room(Q, fail('You are offline', 'You can’t send messages now.', b('Try again', 'primary', 'sm ring')), speech('Try again, button'), tag('Small problem? The focus stays where it was'), prompt('', { hint: 'You are offline', left: '', right: icon('lock', 28, '#5a626b') })),
  'Chỉ dùng màu để thể hiện trạng thái lỗi.': room(Q, ai('<span style="color:#d42222">Sales grew 12% in April. In May we</span>'), problem('Why is this text red? Is it a problem?'), prompt()),

  // Visual design
  'Hiện lỗi ngay tại chỗ câu trả lời lẽ ra xuất hiện.': room(Q, div('position:relative', fail('The answer took too long', 'Your question is saved.', b('Try again', 'primary')), outline('inset:-10px')), tag('Same place as the answer'), prompt()),
  'Dùng style lỗi chuẩn kèm icon.': room(Q, div('position:relative', fail('The answer took too long', 'Your question is saved.'), outline('left:53px;top:43px;width:38px;height:38px')), tag('Icon + red + clear words'), prompt()),
  'Giấu lỗi bên dưới câu trả lời dài.': room(Q, ai('Sales grew 12% in April.', bars(96, 90, 94, 92, 88, 62) + '<span style="font-size:14px;color:#8a94a0">Error: 3 of 5 parts are missing</span>'), problem('I sent this to my boss.<br>I never saw the tiny grey line.'), prompt()),
  'Dùng hình ảnh báo động cho vấn đề nhỏ.': room(Q, div('background:#d42222;color:#fff;border-radius:14px;padding:22px;text-align:center', icon('warning', 84, '#fff'), '<div style="font-size:30px;font-weight:700;margin-top:6px">DANGER! ERROR!</div>', '<div>One picture was not loaded.</div>'), problem('My heart! It is only one picture.'), prompt()),
}
