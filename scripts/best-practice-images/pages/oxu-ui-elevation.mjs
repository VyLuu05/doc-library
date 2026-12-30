import { badge, btn, crop, div, h1, h2, icon, menu, p, problem, small, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

const LG = '0 4px 16px rgba(0,0,0,.13)'
const SM = '0 2px 6px rgba(0,0,0,.08)'

const col = (...c) => div('flex:1;min-width:0;display:flex;flex-direction:column;gap:12px;align-items:stretch', ...c)
const cols = (...c) => div('display:flex;gap:22px', ...c)
const label = (t) => `<div style="font-weight:600;font-size:18px;color:#3f444a">${t}</div>`

// A dropdown with the Level 3 shadow, used in two different products.
const dropdown = (...items) => div(`border:1px solid #7d8791;border-radius:11px;padding:7px;background:#fff;box-shadow:${LG}`, menu(...items).replace('class="menu"', 'class="menu" style="border:0;box-shadow:none;margin-top:0;padding:0"'))

// A white card on a white page.
const surface = (style, ...c) => div(`background:#fff;border-radius:12px;padding:20px 22px;display:flex;flex-direction:column;gap:6px;${style}`, ...c)

export default {
  'Dùng cùng một cấp elevation cho cùng một loại bề mặt trên mọi sản phẩm OXU.': crop(
    h1('Dropdowns'),
    cols(
      col(label('Orders'), dropdown('Edit', 'Duplicate', 'Archive')),
      col(label('Billing'), dropdown('Download', 'Share', 'Delete')),
    ),
    gap(4),
    div('display:flex;justify-content:center', tag('Both: Level 3 · Shadow/lg')),
  ),

  'Kết hợp shadow với viền 1 px trên bề mặt trắng đặt trên nền trắng để cạnh vẫn rõ.': crop(
    h1('Orders'),
    p('Acme · 12 open orders'),
    gap(6),
    surface(`border:1px solid #7d8791;box-shadow:${SM}`, h2('Order 1042'), small('Jane Miller · $420 · Due May 3')),
    gap(2),
    tag('White card on white: 1 px border + Shadow/sm'),
  ),

  'Chồng nhiều shadow hoặc dùng shadow có màu.': crop(
    h1('Orders'),
    cols(
      col(surface('box-shadow:0 8px 24px rgba(0,110,238,.55)', h2('Order 1042'), small('Jane Miller')), gap(8), tag('Colored shadow')),
      col(surface('box-shadow:0 2px 6px rgba(0,0,0,.35),0 8px 18px rgba(0,0,0,.3),0 16px 36px rgba(0,0,0,.25)', h2('Order 1041'), small('Acme')), gap(8), tag('Stacked shadows')),
    ),
    gap(8),
    problem('The cards glow and look heavy and muddy.'),
  ),

  'Dùng cùng lúc shadow và nền gradient trên một thành phần nhỏ.': crop(
    h1('Orders'),
    gap(4),
    div('display:flex;justify-content:center', `<div style="height:58px;border-radius:9px;padding:0 26px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:20px;color:#fff;background:linear-gradient(135deg,#0b3d91,#7427c4);box-shadow:0 6px 18px rgba(0,0,0,.35)">${icon('plus', 22, '#fff')}New order</div>`),
    gap(4),
    div('display:flex;justify-content:center', tag('Small button: gradient + shadow')),
    gap(4),
    problem('Too busy. Two effects fight on one small button.'),
  ),
}
