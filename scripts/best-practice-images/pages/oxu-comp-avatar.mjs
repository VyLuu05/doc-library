import { avatar, between, card, code, crop, div, h1, icon, problem, row, small, speech, stack, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

// A photo avatar, drawn as a soft gradient with a head-and-shoulders shape.
const photo = (size = 72, cls = '') => `<span class="${cls}" style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(160deg,#f6d9bd,#d9a77c);flex:none">${icon('user', size * 0.6, '#6b4a30')}</span>`
const tooltip = (t) => `<span style="display:inline-block;background:#0b0c0e;color:#fff;border-radius:7px;padding:7px 13px;font-size:17px;font-weight:500">${t}</span>`

export default {
  'Đặt alt text cho avatar ảnh bằng tên của người hoặc công ty. Nếu tên đã hiện cạnh avatar, đánh dấu avatar là trang trí.': crop(
    card(row(photo(64)), code('<img alt="Jane Miller">'), speech('Jane Miller, image')),
    card(row(photo(64), '<b>Jane Miller</b>'), code('<img alt="">'), speech('Jane Miller')),
  ),

  'Avatar tương tác cần tên truy cập được và focus ring nhìn thấy được.': crop(
    h1('Assignee'),
    gap(8),
    div('display:flex;flex-direction:column;align-items:flex-start;gap:22px;padding-left:6px', photo(76, 'ring'), tooltip('Jane Miller')),
    code('<button aria-label="Jane Miller">'),
    speech('Jane Miller, button'),
  ),

  'Chỉ dựa vào màu nền để nhận diện người.': crop(
    h1('Assigned to'),
    small('Task: Review Acme contract'),
    gap(4),
    row(avatar('', 76, '#006eee'), avatar('', 76, '#b45309'), avatar('', 76, '#217403'), avatar('', 76, '#7427c4')),
    gap(4),
    problem('Which one is Jane? They all look the same to me.'),
  ),
}
