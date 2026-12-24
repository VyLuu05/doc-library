import { btn, crop, div, h1, h2, icon, keys, link, problem, small, speech, tag } from '../kit.mjs'
import { outline } from '../nav.mjs'
import { gap, toast } from '../data.mjs'
import { popup } from '../surface.mjs'
import { caret, idea, ideas, mark, show } from '../ai.mjs'

const G = (t) => `<span style="color:#66717d">${t}</span>`
/** Letter being written. */
const doc = (html, { h = 170, extra = '', line = '#aab4bf' } = {}) => div(`position:relative;min-height:${h}px;box-sizing:border-box;border:1.5px solid ${line};border-radius:12px;padding:16px 18px;font-size:20px;line-height:1.5`, html, extra)
const H = h1('Email to Acme')
const start = 'Hi Acme team,<br>Thank you for your order. '
const ghost = 'It ships on Friday.'
const head = (t = 'AI suggestion') => `<span style="display:inline-flex;gap:9px;align-items:center;font-size:17px;font-weight:600">${mark(26)}${t}</span>`
const card = (...c) => div('border:1.5px solid #b3d3fb;background:#f3f8ff;border-radius:12px;padding:15px 16px;display:flex;flex-direction:column;gap:11px', ...c)

export default {
  // Content
  'Gợi ý ngắn, liên quan tới việc đang làm.': crop(H, doc(start + caret), head('AI suggestions'), ideas('Add the ship date', 'Say it shorter', 'Add a greeting'), tag('A few words each, all about this email')),
  'Gắn nhãn rõ là gợi ý của AI.': crop(H, doc(start + caret, { h: 130 }), card(div('align-self:flex-start', show(head(), '-6px -9px')), `<span>“${ghost}”</span>`, div('display:flex;gap:10px', btn('Add', 'primary', 'sm'), btn('No, thanks', 'outline', 'sm')))),
  'Cho biết vì sao có gợi ý này khi hữu ích.': crop(H, doc(start + caret, { h: 130 }), card(head(), `<span>“${ghost}”</span>`, div('position:relative;align-self:flex-start;display:flex;gap:9px;align-items:center;font-size:17px;color:#33393f', icon('info', 21, '#0058c2'), 'Order 1042 has a Friday ship date', outline('inset:-7px -9px')), gap(0), btn('Add', 'primary', 'sm'))),
  'Áp dụng gợi ý khi người dùng chưa thao tác.': crop(H, doc(`${start}<span style="background:#fde3e3">We will give you 50% off!</span>`), small('Jane did not press anything'), problem('I never wrote that!<br>I almost sent it to Acme.')),
  'Hiện quá nhiều gợi ý cùng lúc (tối đa 3–5).': crop(H, doc(start + caret, { h: 120 }), ideas('Shorter', 'Longer', 'Kinder', 'More formal', 'Add a date', 'Add a joke', 'Add a price', 'Fix words', 'Translate', 'Add a list', 'New title', 'Say sorry', 'Add a link', 'Sign it'), problem('Fourteen ideas. I stopped reading.')),

  // Interaction
  'Chấp nhận bằng Tab hoặc click, bỏ qua bằng Esc.': crop(H, doc(start + caret + G(ghost)), keys('Tab', '-Add it', 'Esc', '-Say no'), tag('A click on the grey words works too')),
  'Có Undo sau khi áp dụng gợi ý.': crop(H, doc(`${start}${ghost}${caret}`), div('position:relative', toast('Suggestion added', 'Undo')), tag('One press brings your own text back')),
  'Học từ những lần người dùng bỏ qua.': crop(h1('What Jane likes'), ...[['x', '#b91c1c', '“Add a joke”', 'Jane said no 3 times'], ['check', '#217403', '“Add the ship date”', 'Jane said yes 5 times']].map(([i, c, a, b]) => div('display:flex;gap:14px;align-items:center;border:1.5px solid #cdd3d9;border-radius:12px;padding:14px 16px', icon(i, 28, c), div('', `<b>${a}</b>`, small(b)))), head('Next time'), ideas('Add the ship date'), tag('No more jokes')),
  'Lặp lại gợi ý người dùng đã bỏ qua.': crop(H, ...['9:00', '9:02', '9:04'].map((t) => div('display:flex;gap:14px;align-items:center;border:1.5px solid #cdd3d9;border-radius:12px;padding:12px 16px', small(t), idea('Add a joke'), '<span style="flex:1"></span>', small('Jane said no'))), problem('No means no. Stop asking me.')),
  'Cắt ngang lúc gõ bằng pop-up.': popup({ behind: H + doc('Hi Acme team,<br>Thank you for yo', { h: 200 }), width: 430, trouble: 'I was in the middle of a word!' }, head('AI has an idea!'), h2('Make this email kinder?'), div('display:flex;gap:12px', btn('Yes', 'primary', 'sm'), btn('Close', 'outline', 'sm'))),

  // Accessibility
  'Thông báo khi có gợi ý và cách chấp nhận.': crop(H, doc(start + caret + G(ghost)), tag('aria-live="polite"'), speech(`Suggestion: ${ghost}`), speech('Press Tab to add, Escape to skip')),
  'Chip gợi ý dùng được bằng bàn phím.': crop(H, doc(start + caret, { h: 130 }), ideas(idea('Add the ship date', 'ring'), 'Say it shorter', 'Add a greeting'), keys('Tab', '-Next idea', 'Enter', '-Use it'), speech('Add the ship date, button')),
  'Chỉ dùng ghost text mà không có phương án truy cập được.': crop(H, doc(start + caret + G(ghost)), div('', speech('Thank you for your order.')), problem('My screen reader never says<br>that there is a suggestion.')),

  // Visual design
  'Gợi ý trông thứ yếu so với nội dung của người dùng (ví dụ ghost text hoặc chip).': crop(H, doc(start + caret + G(ghost)), div('display:flex;flex-direction:column;gap:12px;align-items:flex-start', tag('Black = Jane wrote it'), tag('Grey = the AI suggests it'))),
  'Dùng một dấu hiệu AI nhất quán.': crop(h1('Same sign everywhere'), ...[['In an email', 'Add the ship date'], ['In a report', 'Add a chart'], ['In a chat', 'Ask about May']].map(([a, b]) => div('display:flex;gap:14px;align-items:center;border:1.5px solid #cdd3d9;border-radius:12px;padding:16px', show(mark(34), '-6px'), div('flex:1;padding-left:4px', small(a), `<b>${b}</b>`), btn('Add', 'outline', 'sm'))), tag('See the star, know it is AI')),
  'Làm gợi ý trông như nội dung đã chốt.': crop(H, doc(`${start}We ship for free this year.`), gap(2), problem('Which part did I write?<br>I almost sent a promise I never made.')),
  'Dùng màu sáng làm phân tâm khỏi công việc.': crop(H, doc(start + caret, { h: 130 }), div('background:linear-gradient(90deg,#ff2d95,#ffb800,#19e36b,#00b3ff);border:6px solid #ff2d95;border-radius:16px;padding:26px 20px;text-align:center;font-size:28px;font-weight:700;color:#0b0c0e', 'NEW AI IDEA!<br>Add the ship date'), problem('It shines so much, I can’t look at my email.')),
}
