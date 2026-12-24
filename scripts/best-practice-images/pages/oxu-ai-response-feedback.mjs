import { btn, code, crop, div, field, h1, h2, icon, problem, small, speech, tag } from '../kit.mjs'
import { outline } from '../nav.mjs'
import { gap } from '../data.mjs'
import { popup } from '../surface.mjs'
import { notice } from '../feedback.mjs'
import { ai, ideas, prompt, room, show, thumb, tools, you } from '../ai.mjs'

const Q = you('Write a title for my report')
const T = '“April sales: up 12%”'
const why = (...t) => ideas(...t)
const on = (t) => `<span style="border:2px solid #006eee;background:#006eee;color:#fff;border-radius:20px;padding:8px 15px;font-size:17px;font-weight:600;display:inline-flex;gap:7px;align-items:center">${icon('check', 18, '#fff')}${t}</span>`
const panel = (...c) => div('border:1.5px solid #cdd3d9;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:13px', ...c)
const big = (up, opt) => thumb(up, { size: 44, ...opt })

export default {
  // Content
  'Có thumbs up / down trên mỗi câu trả lời.': room(Q, ai(T, tools()), you('One more, please'), ai('“A strong April”', tools()), prompt()),
  'Sau thumbs down, hỏi lý do bằng các lựa chọn nhanh, bình luận là tuỳ chọn.': room(Q, ai(T, tools({ sel: 'down' }) + panel('<b>What was wrong?</b>', why('Not true', on('Too long'), 'Not my question'), `<div class="input" style="height:46px"><span class="ghost">Tell us more (optional)</span></div>`)), prompt()),
  'Cảm ơn người dùng và cho biết phản hồi được dùng thế nào.': room(Q, ai(T, tools({ sel: 'down' }) + notice('ok', 'Thank you, Jane', 'We use this to make OXU AI better. Your name is not saved with it.')), prompt()),
  'Bắt buộc bình luận mới gửi được phản hồi.': room(Q, ai(T, tools({ sel: 'down' }) + panel('<b>Tell us why (required)</b>', '<div class="input bad" style="height:46px"></div>', '<span style="color:#b91c1c;font-size:17px;font-weight:500">Write 50 letters or more</span>')), problem('I only wanted to press one button.'), prompt()),
  'Hỏi phản hồi cho mọi câu trả lời bằng pop-up.': popup({ behind: Q + ai(T) + you('One more, please') + ai('“A strong April”'), trouble: 'This opens after every answer!' }, h2('Was this answer good?'), div('display:grid;grid-template-columns:1fr 1fr;gap:12px', btn('Yes'), btn('No', 'outline')), small('Question 9 today')),

  // Accessibility
  'Nhãn nút rõ ràng ("Good response", "Bad response").': room(Q, ai(T, tools()), code('<button aria-label="Good response">', '<button aria-label="Bad response">'), speech('Good response, button'), prompt()),
  'Thông báo trạng thái đã chọn.': room(Q, ai(T, tools({ sel: 'up' })), code('<button aria-pressed="true">'), speech('Good response, selected'), prompt()),
  'Chỉ dùng màu icon để thể hiện đã chọn.': crop(h1('Before and after'), ...[['Before', '#5a626b'], ['After', '#7d6a4a']].map(([t, c]) => div('display:flex;align-items:center;gap:30px;border:1.5px solid #cdd3d9;border-radius:12px;padding:24px', `<b style="width:80px">${t}</b>`, big(true, { color: c }), big(false, { color: '#5a626b' }))), problem('Did it take my vote?<br>Both rows look the same to me.')),

  // Visual design
  'Control phản hồi nhỏ và thứ yếu.': room(Q, ai(T, div('align-self:flex-start', show(tools(), '-6px -10px'))), tag('Small and grey. The answer comes first'), prompt()),
  'Trạng thái đã chọn rõ ràng sau khi bình chọn.': room(h1('Your vote'), div('display:flex;gap:26px;align-items:center', big(true, { color: '#006eee', on: true }), big(false, {})), tag('Full and blue = your vote'), Q, ai(T, tools({ sel: 'up' })), prompt()),
  'Để control phản hồi tranh giành với câu trả lời.': room(Q, ai(T, div('display:flex;gap:16px', ...[[true, '#217403'], [false, '#d42222']].map(([u, c]) => `<span style="flex:1;height:120px;border-radius:16px;background:${c};display:flex;align-items:center;justify-content:center">${thumb(u, { size: 66, color: '#fff', on: true })}</span>`))), problem('The thumbs are bigger than my title!'), prompt()),

  // Layout & positioning
  'Đặt control dưới mỗi câu trả lời, cạnh Copy và Regenerate.': room(Q, ai(T, div('align-self:flex-start', show(tools(), '-6px -10px'))), you('One more, please'), ai('“A strong April”', tools()), prompt()),
  'Hiện form lý do ngay tại chỗ hoặc trong popover nhỏ.': room(Q, ai(T, tools({ sel: 'down' }) + div('position:relative', panel('<b>What was wrong?</b>', why('Not true', 'Too long', 'Not my question')), outline('inset:-8px'))), tag('Right under the answer'), prompt()),
  'Mở modal toàn phần cho phản hồi đơn giản.': popup({ behind: Q + ai(T, tools({ sel: 'down' })), width: 530, trouble: 'All this for one thumbs down?' }, h2('Feedback form (page 1 of 3)'), field('Your name', ''), field('Your email', ''), field('Describe the problem', ''), btn('Next')),
}
