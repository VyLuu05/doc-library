import { code, crop, div, h1, h2, keycap, problem, small, speech, tag } from '../kit.mjs'
import { gap as spacer } from '../data.mjs'

const BORDER = '#6b7580'
const stepBtn = (t, ring = false) => `<span class="${ring ? 'ring' : ''}" style="width:52px;height:52px;flex:none;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:500;line-height:1;border-radius:7px;background:#eef1f4;color:#0b0c0e;${ring ? 'outline-offset:0' : ''}">${t}</span>`
/** Number input: label, then [ − value + ]. */
const num = (label, value, { focus = false, ring = '', width = 260, ghost = false, bare = false } = {}) =>
  `<div class="field" style="width:${width}px">${label ? `<label>${label}</label>` : ''}<div style="height:62px;display:flex;align-items:center;gap:6px;padding:0 5px;border-radius:9px;background:#fff;border:${focus ? '2.5px solid #006eee' : `1.5px solid ${BORDER}`};${focus ? 'box-shadow:0 0 0 4px #cfe3fc' : ''}">${bare ? '' : stepBtn('−', ring === 'minus')}<span style="flex:1;text-align:center;font-size:24px;font-weight:600;${ghost ? 'color:#5a626b;font-weight:400' : ''}">${value}${focus ? '<b class="caret" style="display:inline-block;vertical-align:middle"></b>' : ''}</span>${bare ? '' : stepBtn('+', ring === 'plus')}</div></div>`
const arrows = (...c) => div('display:flex;gap:18px;align-items:center', ...c)

export default {
  'Có giá trị mặc định hợp lý mà phần lớn người dùng không cần đổi.': crop(h1('Add to cart'), small('Most people buy one.'), num('Quantity', '1'), spacer(2), tag('Default: 1. Most people never touch it')),
  'Người dùng cũng có thể gõ giá trị trực tiếp, không chỉ dùng stepper.': crop(h1('Add to cart'), small('Buying for a team? Just type the amount.'), num('Quantity', '24', { focus: true }), spacer(2), tag('Typing 24 is faster than 23 clicks')),
  'Thay đổi dự kiến nhỏ và theo bước nguyên.': crop(h1('Book a table'), small('Usually a few people, one at a time.'), num('Guests', '4'), spacer(2), h2('2 → 3 → 4'), tag('Small range, whole steps of 1')),
  'Giá trị biến động lớn và không có mặc định phù hợp (ví dụ tuổi). Hãy dùng text input.': crop(h1('Your profile'), small('Tell us your age.'), num('Age', '0'), spacer(4), problem('I would have to press + 34 times.')),
  'Giá trị không phải số lượng, như số hộ chiếu, mã bưu chính hoặc số tài khoản ngân hàng. Hãy dùng text input.': crop(h1('Traveller details'), small('Jane Miller · Acme'), num('Passport number', '48213907', { width: 330 }), spacer(4), problem('The arrows can change my passport number.')),
  'Dùng placeholder trong number input.': crop(h1('Add to cart'), num('Quantity', 'e.g. 2', { ghost: true, bare: true, width: 330 }), spacer(4), problem('Is “e.g. 2” already filled in? It disappears when I type.')),
  'Liên kết nhãn với trường.': crop(h1('Add to cart'), num('Quantity', '1', { focus: true }), spacer(2), code('<label for="qty">Quantity</label>', '<input id="qty" type="number">'), speech('Quantity, spin button, 1')),
  'Nút stepper cần tên truy cập được, như “Increase quantity”.': crop(h1('Add to cart'), num('Quantity', '1', { ring: 'plus' }), spacer(2), code('<button aria-label="Increase quantity">'), speech('Increase quantity, button')),
  'Hỗ trợ phím mũi tên để đổi giá trị.': crop(h1('Add to cart'), num('Quantity', '3', { focus: true }), spacer(4), arrows(keycap('↑'), small('Increase by 1')), arrows(keycap('↓'), small('Decrease by 1'))),
}
