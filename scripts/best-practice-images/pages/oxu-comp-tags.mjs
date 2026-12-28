import { code, crop, div, h1, icon, keys, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

// One tag: neutral pill. sel = applied filter (check + blue), ring = keyboard focus, x = remove button.
const pill = (t, { sel = false, ring = false, x = false, xRing = false } = {}) =>
  `<span class="${ring ? 'ring' : ''}" style="display:inline-flex;align-items:center;gap:${x ? 14 : 8}px;height:44px;padding:0 ${x ? 11 : 16}px 0 16px;border-radius:22px;white-space:nowrap;font-size:18px;font-weight:600;flex:none;${sel ? 'background:#0058c2;color:#fff;border:1.5px solid #0058c2' : 'background:#fff;color:#2f353b;border:1.5px solid #7d8791'}">${sel ? icon('check', 18, '#fff') : ''}${t}${x ? `<span class="${xRing ? 'ring' : ''}" style="${xRing ? 'outline-offset:1px;' : ''}display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:#eceff2">${icon('x', 16, '#2f353b')}</span>` : ''}</span>`
const group = (...c) => div('display:flex;flex-wrap:wrap;gap:12px', ...c)

export default {
  // Dùng đúng component
  'Dùng tags cho metadata hỗ trợ: danh mục, thuộc tính, chủ đề.': crop(h1('Acme website'), p('Landing page for the Q2 launch.'), gap(2), group(pill('Design'), pill('Landing page'), pill('Q2 launch')), gap(4), tag('Category · attribute · topic')),
  'Dùng tags cho trạng thái, mức ưu tiên hoặc quyền; hãy dùng semantic badge.': crop(h1('Invoice 1042'), p('Acme · $420'), gap(2), group(pill('Overdue'), pill('High priority'), pill('Admin only')), gap(4), problem('They all look the same. Which one needs me now?')),

  // Accessibility
  'Hành động bỏ cần tên truy cập được có kèm nhãn của tag.': crop(h1('Topics'), row(pill('Design', { x: true, xRing: true }), pill('Sales', { x: true })), gap(2), code('<button aria-label="Remove Design">'), speech('Remove Design, button')),
  'Thông báo trạng thái đã chọn của filter tag.': crop(h1('Filter projects'), group(pill('Design', { sel: true }), pill('Marketing'), pill('Sales')), gap(2), code('<button aria-pressed="true">Design</button>'), speech('Design, toggle button, pressed')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Filter projects'), group(pill('Design'), pill('Marketing', { ring: true }), pill('Sales')), gap(6), keys('Tab', '-Go to a tag'), keys('Enter', '-or', 'Space', '-Select it')),
}
