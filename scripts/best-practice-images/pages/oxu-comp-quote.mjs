import { avatar, code, crop, div, h1, icon, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

const TEXT = '“Acme cut our onboarding from two weeks to three days.”'
const photo = (w, h) => div(`width:${w}px;height:${h}px;flex:none;border-radius:10px;background:linear-gradient(135deg,#3f7bd0,#2b62b8);display:flex;align-items:center;justify-content:center`, icon('user', Math.round(w * 0.5), '#fff'))
const who = (color = '#0b0c0e', sub = '#5a626b') => `<div><b style="color:${color}">Jane Miller</b><div class="small" style="color:${sub}">COO at Acme</div></div>`
const quote = (text, { color = '#0b0c0e', size = 24, caps = false } = {}) => `<div style="font-size:${size}px;line-height:1.35;font-weight:600;color:${color};${caps ? 'text-transform:uppercase;' : ''}">${text}</div>`
const panel = (bg, ...c) => div(`background:${bg};border-radius:14px;padding:24px;display:flex;flex-direction:column;gap:16px`, ...c)

export default {
  'Khi có thể, dùng ảnh riêng cho quote.': crop(
    h1('Customer story'),
    panel('#0b4a94', row(div('flex:1;display:flex;flex-direction:column;gap:16px', quote(TEXT, { color: '#fff', size: 23 }), who('#fff', '#dbe7f7')), photo(170, 200))),
    tag('Photo of Jane, who said it'),
  ),

  'Chỉ dùng màu nền trong biến thể có ảnh.': crop(
    h1('Customer story'),
    panel('#0b4a94', row(div('flex:1;display:flex;flex-direction:column;gap:12px', quote(TEXT, { color: '#fff', size: 21 }), who('#fff', '#dbe7f7')), photo(120, 140))),
    tag('With image: colour allowed'),
    div('border-left:4px solid #cdd3d9;padding:4px 0 4px 18px;display:flex;flex-direction:column;gap:10px', quote(TEXT, { size: 21 }), who()),
    tag('Text only: no colour'),
  ),

  'Đổi màu chữ của component.': crop(
    h1('Customer story'),
    panel('#0b4a94', quote(TEXT, { color: '#e8732a' }), `<div><b style="color:#e8732a">Jane Miller</b><div class="small" style="color:#e8732a">COO at Acme</div></div>`),
    gap(4),
    problem('I can barely read this.'),
  ),

  'Viết quote toàn chữ in hoa; làm giảm khả năng đọc.': crop(
    h1('Customer story'),
    div('border-left:4px solid #cdd3d9;padding:4px 0 4px 18px;display:flex;flex-direction:column;gap:12px', quote(TEXT, { caps: true, size: 23 }), who()),
    gap(4),
    problem('Every word looks the same. It is hard to read.'),
  ),

  'Dùng markup `blockquote` và kèm tên người phát biểu bằng chữ nhìn thấy được.': crop(
    h1('Customer story'),
    div('border-left:4px solid #006eee;padding:4px 0 4px 18px;display:flex;flex-direction:column;gap:12px', quote(TEXT, { size: 23 }), who()),
    tag('<blockquote> + visible name'),
    gap(2),
    code('<blockquote>', '  <p>Acme cut our onboarding…</p>', '  <footer>Jane Miller</footer>', '</blockquote>'),
    speech('Quote. Acme cut our onboarding from two weeks to three days. Jane Miller'),
  ),

  'Ảnh đại diện cần alt text, hoặc là trang trí nếu tên đã hiện.': crop(
    h1('Profile photo'),
    div('border:1.5px solid #dbe0e5;border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:12px',
      row(avatar('JM', 64), who()),
      tag('Name is visible: alt=""')),
    div('border:1.5px solid #dbe0e5;border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:12px',
      row(avatar('JM', 64), small('No name next to the photo')),
      tag('No name: alt="Jane Miller"')),
  ),
}
