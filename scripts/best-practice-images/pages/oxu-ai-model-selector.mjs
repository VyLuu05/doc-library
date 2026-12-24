import { badge, between, code, crop, div, h1, h2, icon, keys, problem, small, speech, tag } from '../kit.mjs'
import { app, phoneBar, sidebar, webSide } from '../nav.mjs'
import { gap, table } from '../data.mjs'
import { notice } from '../feedback.mjs'
import { sheet, sheetHead } from '../surface.mjs'
import { ai, best, box, model, pick, prompt, room, top, you, show } from '../ai.mjs'

const Q = you('Write a plan for May')
const three = (o = {}) => box(model('Fast', 'Quick answers for easy questions'), model('Balanced', 'Good for most work', { on: true, right: o.best ?? '' }), model('Advanced', 'Slower, for hard questions'))
const own = (t) => prompt('', { mid: pick(t) })

export default {
  // Content
  'Đặt tên model theo năng lực (Fast, Balanced, Advanced), kèm mô tả ngắn.': room(h1('Choose a model'), three(), tag('The name says what it is good at'), own('Balanced')),
  'Cho thấy đánh đổi: tốc độ, chất lượng, chi phí, giới hạn.': crop(h1('Compare models'), table(['', 'Fast', 'Balanced', 'Advanced'], [['Speed', '2 s', '6 s', '20 s'], ['Quality', 'Good', 'Better', 'Best'], ['Cost', '$', '$$', '$$$'], ['Per day', 'No limit', '200', '40']].map(([a, ...r]) => [`<b>${a}</b>`, ...r]), { cols: '1fr 1fr 1fr 1.1fr', size: 18 }), tag('Better answers are slower and cost more')),
  'Đánh dấu model mặc định / khuyến nghị.': room(h1('Choose a model'), div('position:relative', three({ best: show(best) })), own('Balanced')),
  'Chỉ dùng thuật ngữ nhà cung cấp hoặc mã phiên bản làm tên.': room(h1('Choose a model'), box(model('xl-70b-instruct-0425', ''), model('xl-8x7b-moe-q4', '', { on: true }), model('mini-3b-128k-v2.1', '')), problem('Which one writes a good email?'), own('xl-8x7b')),
  'Đổi model mà không báo người dùng.': room(you('Write a plan for May'), ai('Here is a full plan with 12 steps.', '', { name: 'OXU AI · Advanced' }), you('Now one for June'), ai('June: do some work.', '', { name: 'OXU AI · Fast' }), problem('Why is this answer so weak?<br>No one told me the model changed.'), prompt()),

  // Behavior
  'Nhớ lựa chọn gần nhất của người dùng.': room(small('Monday'), div('display:flex;gap:12px;align-items:center', 'Jane chooses', pick('Advanced')), gap(2), small('Tuesday, new chat'), h1('Good morning, Jane'), tag('Still “Advanced”'), prompt('', { mid: show(pick('Advanced')) })),
  'Cho biết tính năng nào không có trên một model.': room(h1('Choose a model'), box(model('Fast', 'No pictures, no web search', { right: badge('Text only') }), model('Balanced', 'Reads files and pictures', { on: true }), model('Advanced', 'Files, pictures and web search')), notice('info', 'Fast can’t read your picture'), own('Balanced')),
  'Model đang chọn luôn hiện trong cuộc hội thoại.': room(top(show(pick('Balanced'))), Q, ai('Here is a plan with 4 steps.'), you('Make it shorter'), ai('1. Call Acme. 2. Send the offer.'), prompt()),
  'Reset model khi người dùng bắt đầu tin nhắn mới.': room(small('Message 1'), div('display:flex;gap:12px;align-items:center', 'Jane chooses', pick('Advanced')), small('Message 2'), div('display:flex;gap:12px;align-items:center', 'It is back to', pick('Fast')), small('Message 3'), div('display:flex;gap:12px;align-items:center', 'It is back to', pick('Fast')), problem('I have to choose again every time.'), own('Fast')),
  'Ẩn model bị giới hạn mà không giải thích cách có quyền dùng.': room(h1('Choose a model'), box(model('Fast', 'Quick answers', { on: true }), model('Balanced', 'Good for most work')), problem('Tom has “Advanced”. Where is mine?<br>Who can give it to me?'), own('Fast')),

  // Accessibility
  'Dùng pattern listbox / menu chuẩn, hỗ trợ bàn phím.': room(between(h2('Choose a model'), tag('role="listbox"')), box(model('Fast', 'Quick answers', { cls: 'focus' }), model('Balanced', 'Good for most work', { on: true }), model('Advanced', 'For hard questions')), keys('↑', '↓', '-Move', 'Enter', '-Choose', 'Esc', '-Close'), own('Balanced')),
  'Thông báo model đã chọn.': room(Q, ai('Here is a plan with 4 steps.'), code('<button aria-label="Model: Advanced">'), speech('Advanced, selected'), speech('Model: Advanced, button'), own('Advanced')),
  'Chỉ dùng icon để thể hiện mức model.': room(h1('Choose a model'), div('display:flex;gap:16px', ...['rocket', 'star', 'grid'].map((i, n) => div(`width:92px;height:92px;border-radius:14px;border:${n === 1 ? '3px solid #006eee' : '1.5px solid #cdd3d9'};display:flex;align-items:center;justify-content:center`, icon(i, 44)))), problem('A rocket, a star and four squares.<br>Which one is the fast one?'), prompt()),

  // Layout & positioning
  'Đặt bộ chọn gần ô nhập prompt hoặc trên header của chat.': room(Q, ai('Here is a plan with 4 steps.'), tag('One press away from your message'), prompt('', { mid: show(pick('Balanced')) })),
  'Dùng bottom sheet trên mobile.': app(phoneBar('burger', 'OXU AI'), you('Write a plan for May'), sheet(344, {}, sheetHead('Choose a model'), model('Fast', 'Quick answers'), model('Balanced', 'Good for most work', { on: true }), model('Advanced', 'For hard questions'))),
  'Giấu bộ chọn trong settings khi người dùng hay đổi.': webSide(sidebar(['chat|Chats', 'users|Team', '*gear|Settings', '>General', '>Privacy', '>*AI', '>>Advanced']), h2('Settings › AI › Advanced'), between('<b>Model</b>', pick('Balanced')), gap(10), problem('I change this 10 times a day.<br>Each time I must leave my chat.')),
}
