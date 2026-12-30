import { between, btn, card, crop, div, h1, h2, icon, lines, p, problem, row, small, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note } from '../nav.mjs'

const BLUE = '#026EEE'
const sm = (t, kind = 'primary') => btn(t, kind, 'sm')
const blueBtn = (t, bg = BLUE, extra = '') => `<span class="btn sm" style="background:${bg};color:#fff;${extra}">${t}</span>`
const flat = (t, color) => `<span style="color:${color};font-weight:600">${t}</span>`

// Alert-like status line: icon + text, colours from the semantic scale (dark step for text).
const status = (ic, text, fg, bg, iconColor) => div(`display:flex;align-items:center;gap:12px;background:${bg};color:${fg};border-radius:9px;padding:13px 16px;font-weight:600;font-size:20px`, icon(ic, 24, iconColor), `<span>${text}</span>`)

const category = (ic, name, bg, fg) => div('flex:1;display:flex;flex-direction:column;align-items:center;gap:10px;border:1.5px solid #dbe0e5;border-radius:12px;padding:16px 8px', div(`width:56px;height:56px;border-radius:12px;background:${bg};display:flex;align-items:center;justify-content:center`, icon(ic, 30, fg)), `<b style="font-size:19px">${name}</b>`)

const para = (...c) => `<div class="p" style="line-height:1.7">${c.join('')}</div>`

const bars = (items) => div('display:flex;align-items:flex-end;gap:26px;height:170px;padding:0 10px;border-bottom:2px solid #8e9ba8', ...items.map(([h, style, label]) => div('flex:1;display:flex;flex-direction:column;align-items:center;gap:6px', `<b style="font-size:19px">${label}</b>`, div(`width:100%;height:${h}px;${style}`))))

const dotRow = (t, color, label) => between(row(`<span style="width:18px;height:18px;border-radius:50%;background:${color};flex:none"></span>`, `<b>${t}</b>`), label)

export default {
  // Primary
  'Dùng Primary cho hành động quan trọng nhất và trạng thái đã chọn chính, như Create workspace hoặc Submit request.': crop(h1('Workspaces'), p('Set up a space for your team.'), gap(4), row(blueBtn('Create workspace', BLUE, 'height:58px;font-size:20px;padding:0 22px'), btn('Cancel', 'outline')), gap(4), tag('Primary #026EEE: the one main action')),
  'Dùng Primary để trang trí, cho hành động phụ hoặc các thành phần tranh giành sự chú ý.': crop(div(`background:${BLUE};color:#fff;border-radius:12px;padding:14px 18px;font-weight:600;font-size:20px`, 'Welcome to OXU'), h2('Request #1042'), row(blueBtn('Submit request'), blueBtn('Save draft'), blueBtn('Cancel')), row(blueBtn('Print'), blueBtn('Share')), gap(4), problem('Everything is blue. Which button do I press?')),

  // Neutrals
  'Dùng thang đen và xám cho chữ, viền, đường phân cách và bề mặt: Dark cho chữ chính, Gray cho chữ phụ, gray 1000–1200 cho nền.': crop(div('background:#F9F9F9;border:1.5px solid #E5E9EE;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:14px', `<div style="font-size:26px;font-weight:700;color:#0B0809">Project budget</div>`, `<div style="font-size:20px;color:#444746">Updated by Jane Miller, Acme</div>`, '<hr>', between(`<span style="color:#0B0809;font-weight:600;font-size:20px">Total spent</span>`, `<span style="color:#444746;font-size:20px">$4,200</span>`)), gap(4), div('display:flex;flex-direction:column;gap:10px', tag('Dark #0B0809: main text'), tag('Gray #444746: secondary text'), tag('Gray 1200 #F9F9F9: surface'))),
  'Dùng màu thương hiệu cho chữ nội dung.': crop(h2('Project budget'), para(`<span style="color:#FF9500">Updated by Jane Miller</span> `, `<span style="color:#30B0C7">from Acme. The total spent so far is</span> `, `<span style="color:#EB2F96">$4,200 of $6,000,</span> `, `<span style="color:#A0D911">and the rest is planned for May.</span>`), lines(90, 70), gap(4), problem('Orange, teal, pink: I can barely read it.')),

  // Semantic
  'Chỉ dùng Success, Warning và Error để báo trạng thái, luôn kèm icon và chữ.': crop(h1('Payments'), status('check', 'Payment received', '#217403', '#F0F9EC', '#288B03'), status('warning', 'Card expires soon', '#915500', '#FFF7ED', '#B56A00'), status('x', 'Payment failed', '#9C1B1B', '#FFF2F2', '#DC2626'), gap(2), tag('Success, Warning, Error: icon + text')),
  'Dùng màu ngữ nghĩa để trang trí hoặc làm thương hiệu.': crop(div('background:#2FA304;color:#fff;border-radius:12px;padding:16px 20px;font-weight:700;font-size:26px', 'Summer sale'), div('background:#FF9500;border-radius:12px;padding:12px 20px;font-weight:600;font-size:20px;color:#0B0809', 'Free shipping this week'), row(blueBtn('Shop now', '#DC2626')), gap(4), problem('Red and orange mean trouble. Did something fail?')),

  // Brand colors
  'Dùng màu thương hiệu cho nhận diện sản phẩm, danh mục, tag và biểu đồ: bước nhạt (50–100) cho nền, 500–700 cho icon và điểm nhấn.': crop(h1('Categories'), row(category('image', 'Design', '#F4EBFD', '#7D2BC7'), category('chart', 'Finance', '#EAF7F9', '#227D8D'), category('book', 'Docs', '#EEEEFB', '#4B49B6')), gap(2), tag('Background 50, icon 600-700')),
  'Thêm màu hoặc biến thể chưa được duyệt làm loãng thương hiệu OXU.': crop(h1('OXU buttons'), row(blueBtn('Open', '#026EEE'), blueBtn('Open', '#1A73E8'), blueBtn('Open', '#0057FF'), blueBtn('Open', '#4F8EF7')), row(blueBtn('Open', '#2B6CB0'), blueBtn('Open', '#0A84FF')), gap(4), problem('Six blues. Which one is OXU?')),

  // Gradient
  'Dùng Gradient 1 tiết chế, ở vùng hero và điểm nhấn thương hiệu.': crop(div('height:190px;border-radius:14px;background:linear-gradient(90deg,#0168ED,#00A4D5);padding:26px;display:flex;flex-direction:column;justify-content:center;gap:16px', `<div style="font-size:33px;font-weight:700;line-height:1.2;color:#fff;width:250px">Meet OXU</div>`, `<span class="btn sm" style="background:#fff;color:${BLUE}">Get started</span>`), h2('Plans'), p('Plain white below the hero.'), lines(90, 70), gap(2), tag('Gradient 1 only in the hero')),
  'Dùng gradient phía sau nội dung dày đặc hoặc dữ liệu quan trọng.': crop(div('border-radius:14px;background:linear-gradient(90deg,#0168ED,#00A4D5);padding:20px 22px;display:flex;flex-direction:column;gap:12px;color:#444746', h2('Monthly report'), ...[['Acme', '$4,200'], ['Globex', '$3,150'], ['Initech', '$2,980'], ['Umbrella', '$1,640']].map(([a, b]) => `<div class="row between" style="font-size:20px"><span>${a}</span><b>${b}</b></div>`)), gap(2), problem('Text and numbers sink into the gradient.')),

  // Links
  'Link trong đoạn văn dùng Primary kèm gạch chân, tách biệt rõ với chữ xung quanh.': crop(h1('Billing'), para('Your plan renews on May 3. Read the ', `<span style="color:${BLUE};text-decoration:underline;font-weight:600">refund policy</span>`, ' or ', `<span style="color:${BLUE};text-decoration:underline;font-weight:600">contact support</span>`, ' if you have questions.'), gap(4), tag('Primary + underline')),
  'Chỉ dùng màu để nhận biết link.': crop(h1('Billing'), para('Your plan renews on May 3. Read the ', `<span style="color:${BLUE}">refund policy</span>`, ' or ', `<span style="color:${BLUE}">contact support</span>`, ' if you have questions.'), gap(4), problem('Which words are links? Only the colour tells me.')),

  // Accessibility
  'Luôn thêm icon, nhãn hoặc hoa văn bên cạnh màu.': crop(h1('Requests'), bars([[110, `background:${BLUE}`, '12 Approved'], [70, 'background:repeating-linear-gradient(45deg,#9C1B1B 0 6px,#fff 6px 12px);border:2px solid #9C1B1B', '8 Rejected']]), gap(2), tag('Colour + pattern + label')),
  'Chỉ dựa vào màu để truyền tải thông tin.': crop(h1('Invoices'), dotRow('Invoice 1042', '#2FA304', ''), dotRow('Invoice 1041', '#FF9500', ''), dotRow('Invoice 1040', '#DC2626', ''), gap(4), problem('Green, orange, red. What do they mean?')),
}
