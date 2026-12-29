import { between, code, crop, div, h1, icon, lines, measure, problem, row, small, speech, silence, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note, pop, siteBar, web } from '../nav.mjs'

const DOTS = 'radial-gradient(circle,rgba(255,255,255,.16) 2.5px,transparent 3px) 0 0/22px 22px'
const BUSY = 'radial-gradient(circle at 18% 30%,#f5c542 0 14%,transparent 15%),radial-gradient(circle at 72% 70%,#e0457b 0 18%,transparent 19%),radial-gradient(circle at 90% 20%,#2fa4a0 0 12%,transparent 13%),repeating-linear-gradient(45deg,#6a4fd0 0 16px,#3b2a8c 16px 32px)'
const FOCAL = 'radial-gradient(circle at 78% 50%,#ffe14d 0 22%,#ff8a1f 23% 34%,transparent 35%),#12315f'

/** Slim hero: full-width band with overline, title and body. `over` = black overlay opacity. */
const hero = ({ bg, over = 0, color = '#fff', body = '#fff', overline = 'Trip planner', title = 'Plan your next trip', text = 'Routes, stays and tickets in one place.', extra = '', pad = '24px 28px', titleStyle = '' }) =>
  div(`position:relative;overflow:hidden;border-radius:12px;padding:${pad};background:${bg};flex:none`,
    over ? div(`position:absolute;inset:0;background:rgba(0,0,0,${over})`) : '',
    div(`position:relative;display:flex;flex-direction:column;gap:6px;color:${color}`,
      `<div style="font-size:16px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">${overline}</div>`,
      `<div style="font-size:31px;font-weight:700;line-height:1.2;${titleStyle}">${title}</div>`,
      `<div style="font-size:19px;color:${body}">${text}</div>`),
    extra)

const ratioRow = (sample, name, value) => between(row(sample, small(name)), note(value))

export default {
  // Nội dung
  'Giữ overline và tiêu đề mỗi phần tối đa 40 ký tự, phần thân tối đa 80 ký tự.': crop(h1('Trips'), hero({ bg: '#0a4aa6', over: 0, overline: 'Trip planner', title: 'Plan your next trip', text: 'Routes, stays and tickets in one place.' }), gap(2), row(tag('Overline ≤ 40'), tag('Title ≤ 40')), tag('Body ≤ 80')),
  'Nhồi tiêu đề và mô tả; chỉ đưa vào phần thiết yếu.': crop(h1('Trips'), hero({ bg: '#0a4aa6', pad: '18px 22px', overline: 'New: trip planner for teams, families and solo travellers', title: 'Plan, book, share and manage every trip', text: 'Routes, stays, tickets, visas, insurance, cars, reviews and daily budgets in one place.' }).replace('font-size:31px', 'font-size:24px').replace('font-size:19px', 'font-size:16px'), gap(4), problem('Too much to read before the page starts.')),

  // Ảnh nền
  'Chọn ảnh nền tinh tế, dạng hoa văn, hỗ trợ thông điệp.': crop(h1('Trips'), hero({ bg: `${DOTS},#0a4aa6` }), gap(2), tag('Quiet pattern, nothing to look at')),
  'Với ảnh rối, tăng overlay lên khoảng 50% đen để chữ dễ đọc. Ảnh rối vẫn có thể gây phân tâm, nên ưu tiên ảnh yên.': crop(h1('Trips'), hero({ bg: BUSY, over: 0.5 }), gap(2), tag('Busy image: overlay about 50% black')),
  'Dùng ảnh nền có điểm nhấn tranh giành với nội dung.': crop(h1('Trips'), hero({ bg: FOCAL, text: 'Routes, stays and tickets.', pad: '24px 190px 24px 28px' }), gap(4), problem('The bright sun pulls my eyes away from the title.')),
  'Thêm bong bóng khuyến mãi, giá hoặc thành phần khác che chữ.': crop(h1('Trips'), hero({ bg: '#0a4aa6', extra: div('position:absolute;left:205px;top:28px;width:128px;height:128px;border-radius:50%;background:#ffd23f;color:#111;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;transform:rotate(-8deg);box-shadow:0 4px 12px rgba(0,0,0,.35);z-index:2', '<span style="font-size:20px">SALE</span>', '<span style="font-size:30px">$19</span>') }), gap(4), problem('A price bubble hides the title.')),

  // Màu và tương phản
  'Dùng chữ White hoặc Gray 600, và thêm overlay 20% đen khi cần.': crop(h1('Trips'), hero({ bg: '#1f7ae0', over: 0.2 }), hero({ bg: '#e8f2ff', color: '#5a626b', body: '#5a626b', title: 'Plan your next trip' }).replace('color:#5a626b', 'color:#5a626b'), gap(2), row(tag('White + 20% black'), tag('Gray 600 on light'))),
  'Dùng màu nền chưa duyệt; có thể không đạt tương phản trên một số viewport.': crop(h1('Trips'), hero({ bg: '#f5a524' }), gap(4), problem('White text washes out on this orange.')),
  'Dùng tổ hợp màu chữ và nền không đạt chuẩn tương phản.': crop(h1('Trips'), hero({ bg: '#cfe2fa', color: '#a9b4c0', body: '#a9b4c0' }), gap(4), problem('The pale grey text is too faint to read.')),

  // Vị trí
  'Dùng slim hero ở bất kỳ đâu ngoài đầu trang, ngay dưới thanh điều hướng.': web(siteBar('Trips', 'Stays'), h1('Rome guide'), lines(94, 88, 70), hero({ bg: '#0a4aa6', pad: '14px 22px' }).replace('font-size:31px', 'font-size:24px').replace('font-size:19px', 'font-size:16px'), lines(90, 96, 60), pop('left:60px;right:60px;bottom:14px;text-align:center', 'A hero in the middle of the page?')),

  // Accessibility
  'Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.': crop(h1('Contrast'), ratioRow(`<span style="background:#1f7ae0;padding:6px 12px;border-radius:7px;font-weight:600"><span style="color:#fff">Plan</span></span>`.replace('background:#1f7ae0', 'background:#1962b3'), 'White on blue + 20% black', '6.1:1'), ratioRow(`<span style="background:#e8f2ff;color:#5a626b;padding:6px 12px;border-radius:7px;font-weight:600">Plan</span>`, 'Gray 600 on light', '5.5:1'), gap(2), small('Text needs 4.5:1. Icons and borders need 3:1.')),
  'Dùng đúng cấp heading cho tiêu đề.': crop(hero({ bg: '#0a4aa6', title: 'Plan your next trip' }), gap(2), tag('<h1> Plan your next trip'), gap(2), speech('Plan your next trip, heading level 1')),
  'Ảnh nền là trang trí.': crop(hero({ bg: `${DOTS},#0a4aa6` }), gap(2), code('<img src="pattern.png" alt="">'), silence('Background pattern: skipped'), speech('Plan your next trip')),
}
