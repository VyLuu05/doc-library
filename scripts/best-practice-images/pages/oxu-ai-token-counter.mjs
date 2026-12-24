import { between, code, crop, div, h1, h2, icon, p, problem, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { notice } from '../feedback.mjs'
import { file, fill, meter, prompt, send, sendOff, show, you } from '../ai.mjs'

const T = 'Write a report about our sales in April. Use the numbers from the file.'
const count = (t, { color = '#5a626b', w = 500, ic = '' } = {}) => `<span style="display:inline-flex;gap:7px;align-items:center;font-size:16px;font-weight:${w};color:${color};white-space:nowrap">${ic ? icon(ic, 19, color) : ''}${t}</span>`
/** Prompt box with the counter next to Send. */
const pb = (value, c, { right = send, ...o } = {}) => prompt(value, { right: `<span style="display:inline-flex;gap:14px;align-items:center">${c}${right}</span>`, ...o })
const H = h1('New question')
/** Heading on top, everything else next to the prompt box. */
const low = (...c) => crop(H, fill, ...c)
const grey = count('1,200 / 8,000 tokens')
const over = count('8,400 / 8,000 · 400 too many', { color: '#b91c1c', w: 700, ic: 'warning' })
const near = count('7,200 / 8,000 tokens', { color: '#0b0c0e', w: 700 })
const level = (t, c, k) => div('display:flex;flex-direction:column;gap:12px;border:1.5px solid #cdd3d9;border-radius:12px;padding:16px', between(`<b>${t}</b>`, c), meter(...k))

export default {
  // Content
  'Hiện mức dùng bằng cách dễ hiểu, như "1,200 / 8,000 tokens".': low(tag('Used / most you can use'), pb(T, show(grey, '-7px -8px'))),
  'Giải thích chuyện gì xảy ra khi chạm giới hạn: bị cắt, chặn gửi, hay tốn thêm chi phí.': low(notice('info', 'At 8,000 tokens, Send turns off', 'Nothing is cut and you pay nothing more. Make the text shorter to send it.'), pb(T, near)),
  'Hiện chi phí ước tính khi liên quan.': low(tag('You know the price before you send'), pb(T, `${count('1,200 / 8,000')}${show(count('About $0.02', { color: '#0b0c0e', w: 700 }), '-7px -7px')}`)),
  'Hiện số thô không có ngữ cảnh.': low(problem('1200 what? Is it a lot?<br>How many can I use?'), pb(T, count('1200'))),
  'Chặn gửi mà không giải thích vì sao.': low(problem('Send is grey. Is it broken?<br>What do I have to change?'), pb(T, '', { right: sendOff })),

  // Thresholds
  'Style trung tính dưới 80%, màu chữ chính từ 80–100%, lỗi khi vượt giới hạn.': crop(h1('Three looks'), level('Under 80%', grey, [15, '#98a2ad']), level('80 to 100%', near, [90, '#0b0c0e']), level('Over', count('8,400 / 8,000', { color: '#b91c1c', w: 700, ic: 'warning' }), [100, 'bad']), tag('Grey, then black, then red')),
  'Cảnh báo trước khi người dùng chạm giới hạn.': low(tag('Said at 90%, not at 100%'), pb(T, near, { above: `<span style="display:flex;gap:9px;align-items:center;font-size:17px;font-weight:600">${icon('info', 22)}You have 800 tokens left</span>` })),
  'Dùng màu đỏ trước khi vượt giới hạn.': low(problem('It is red. Did I do something wrong?<br>I still have half of the space.'), pb(T, count('4,000 / 8,000 tokens', { color: '#d42222', w: 700, ic: 'warning' }), { line: '#d42222' })),
  'Đổi màu mà không đổi cả chữ.': crop(h1('Under and over'), level('Monday', count('Tokens', { color: '#5a626b', w: 700 }), [60, '#98a2ad']), level('Tuesday', count('Tokens', { color: '#d42222', w: 700 }), [100, 'bad']), problem('Only the color is new.<br>What is it telling me?')),

  // Accessibility
  'Gắn bộ đếm với ô nhập bằng `aria-describedby`.': low(code('<textarea aria-describedby="count">', '<p id="count">1,200 of 8,000 tokens</p>'), speech('Ask OXU AI, edit text, 1,200 of 8,000 tokens'), pb('', grey, { focus: true })),
  'Chỉ thông báo số lượng khi gần hoặc vượt giới hạn (`aria-live="polite"`).': crop(h1('What is read out loud'), between('<b>1,200 tokens</b>', small('Nothing is read')), meter(15, '#98a2ad'), between('<b>7,200 tokens</b>', small('Read once')), meter(90, '#0b0c0e'), speech('800 tokens left'), between('<b>8,400 tokens</b>', small('Read once')), meter(100, 'bad'), speech('400 tokens too many'), tag('aria-live="polite"')),
  'Thông báo sau mỗi lần gõ phím.': low(speech('1,201 of 8,000'), speech('1,202 of 8,000'), speech('1,203 of 8,000'), problem('It talks after every letter.<br>I can’t hear my own words.'), pb('Write', count('1,203 / 8,000'), { focus: true })),
  'Chỉ dựa vào màu.': low(problem('A red dot. What does it want?'), pb(T, '<i style="width:18px;height:18px;border-radius:50%;background:#d42222"></i>', { right: sendOff })),

  // Layout & positioning
  'Đặt bộ đếm ở góc dưới bên phải ô nhập prompt.': low(tag('Bottom right, next to Send'), pb(T, show(grey, '-7px -8px'))),
  'Hiện chi tiết (prompt, file, lịch sử) trong popover.': low(div('align-self:flex-end;width:340px;border:1.5px solid #cdd3d9;border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.16);padding:18px 20px;display:flex;flex-direction:column;gap:13px', h2('1,200 tokens'), ...[['Your question', '40'], ['April.pdf', '860'], ['Older messages', '300']].map(([a, b]) => `<div style="display:flex;justify-content:space-between;font-size:18px"><span>${a}</span><b>${b}</b></div>`)), pb(T, grey)),
  'Ẩn bộ đếm cho tới khi chạm giới hạn.': low(notice('bad', 'Your text is too long', 'Remove 400 tokens to send it.'), problem('Why tell me only now?<br>I wrote for 20 minutes.'), pb(T, over, { right: sendOff })),
}
