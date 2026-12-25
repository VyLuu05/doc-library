import { between, card, code, crop, div, h1, h2, icon, p, problem, row, small, speech, stack, tag, toggle } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note, spinner } from '../nav.mjs'

const L1 = '#e3e8ed'
const L2 = '#dde2e8'
const GRAY100 = '#f1f3f5'

const bone = (w, h = 14, color = L1, r = 7, extra = '') => `<div style="width:${w};height:${h}px;border-radius:${r};background:${color};flex:none;${extra}"></div>`
const disc = (s, color = L1) => bone(`${s}px`, s, color, '50%')
/** Avatar + two lines, the usual list row. */
const item = (color = L1) => row(disc(52, color), div('flex:1;display:flex;flex-direction:column;gap:10px', bone('62%', 14, color), bone('40%', 12, color)))
const skeletonList = (n = 3, color = L1) => stack(18, ...Array.from({ length: n }, () => item(color)))
const sheen = (w, h, r = 7) => bone(w, h, L1, r, 'background:linear-gradient(90deg,#e3e8ed 0%,#e3e8ed 30%,#f3f5f7 50%,#e3e8ed 70%,#e3e8ed 100%)')
const panel = (bg, ...c) => div(`background:${bg};border:1.5px solid #dbe0e5;border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:16px`, ...c)
const wheel = (size = 44) => spinner(size)

export default {
  // Thời lượng
  'Dùng skeleton loader cho nội dung thường tải trong 1–10 giây.': crop(
    between(h1('Team'), tag('Loads in about 3 s')),
    skeletonList(4),
  ),
  'Dùng cho tiến trình từ 10 giây trở lên; hãy hiện tiến độ thật hoặc ước tính.': crop(
    h1('Export invoices'),
    p('Exporting 2,400 invoices for Acme…'),
    skeletonList(3),
    tag('Takes about 4 minutes'),
    problem('Is it stuck? I can’t tell how long this takes.'),
  ),
  'Dùng cho lần tải từ 1 giây trở xuống; hãy hiện trạng thái trống.': crop(
    h1('Notes'),
    between(small('Loaded in'), tag('0.3 s')),
    card(skeletonList(2)),
    problem('Gray boxes flash, then jump away.'),
  ),

  // Hình dạng
  'Chọn biến thể theo bề mặt: Light 1 trên nền trắng, Light 2 trên nền Gray 100.': crop(
    h2('Pick the variant by surface'),
    panel('#ffffff', skeletonList(2, L1), note('Light 1 on white')),
    panel(GRAY100, skeletonList(2, L2), note('Light 2 on Gray 100')),
  ),
  'Dùng hình đơn giản, canh theo grid, phản ánh nội dung cuối cùng. Nếu không biết lượng nội dung, hãy ước lượng tốt nhất.': crop(
    h2('Same grid before and after'),
    panel('#fff', small('Loading'), row(disc(60), div('flex:1;display:flex;flex-direction:column;gap:10px', bone('55%', 18), bone('35%', 14))), stack(10, bone('100%', 14), bone('88%', 14), bone('60%', 14))),
    panel('#fff', small('Loaded'), row(`<span class="avatar" style="width:60px;height:60px;background:#006eee;font-size:22px">JM</span>`, div('flex:1', '<b>Jane Miller</b>', small('jane@acme.com'))), stack(10, '<div class="small" style="line-height:14px;height:14px">Product designer at Acme, based in Austin.</div>', '<div class="small" style="line-height:14px;height:14px">Works on OXU onboarding and settings.</div>', '<div class="small" style="line-height:14px;height:14px">Joined in March.</div>')),
  ),
  'Làm khung skeleton phức tạp; giữ đơn giản.': crop(
    h2('Profile'),
    panel('#fff',
      row(disc(30), bone('90px', 10), bone('40px', 10), bone('60px', 10), disc(22), disc(22)),
      row(bone('60px', 60, L1, 6), div('flex:1;display:flex;flex-direction:column;gap:6px', bone('90%', 8), bone('70%', 6), bone('84%', 8), bone('50%', 6))),
      row(bone('44px', 22, L1, 11), bone('60px', 22, L1, 11), bone('36px', 22, L1, 11), bone('52px', 22, L1, 11), bone('30px', 22, L1, 11)),
      row(bone('30%', 6), bone('18%', 6), bone('26%', 6), bone('12%', 6)),
      row(bone('40px', 40, L1, 6), bone('40px', 40, L1, 6), bone('40px', 40, L1, 6), bone('40px', 40, L1, 6), bone('40px', 40, L1, 6)),
    ),
    problem('Too busy. I can’t tell what is coming.'),
  ),

  // Kết hợp
  'Chỉ dùng loading wheel khi skeleton không khả thi.': crop(
    h1('Generate report'),
    p('The layout of the result is not known yet.'),
    div('border:1.5px solid #dbe0e5;border-radius:12px;height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px', wheel(56), '<b>Loading</b>'),
    tag('No shape to draw: use the wheel'),
  ),
  'Chồng hoặc lồng các skeleton loader.': crop(
    h1('Team'),
    div(`background:${L1};border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:14px`,
      bone('50%', 16, '#c9d0d8'),
      div('background:#d3d9e0;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px', bone('60%', 14, '#bcc4cd'), div('background:#c9d0d8;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:10px', bone('70%', 12, '#aeb7c1'), bone('40%', 12, '#aeb7c1'))),
    ),
    problem('Gray boxes inside gray boxes. What is loading?'),
  ),
  'Kết hợp skeleton loader với loading wheel.': crop(
    between(h1('Team'), wheel(38)),
    skeletonList(3),
    problem('Two loading signals. Which one should I trust?'),
  ),

  // Accessibility
  'Ẩn các hình skeleton khỏi trình đọc màn hình và thông báo “Loading” một lần.': crop(
    h1('Team'),
    div('position:relative;display:flex;flex-direction:column;gap:12px', tag('aria-hidden="true"'), skeletonList(2)),
    code('<div role="status">Loading</div>'),
    speech('Loading'),
  ),
  'Tôn trọng tuỳ chọn giảm chuyển động cho hiệu ứng sóng.': crop(
    h2('Display'),
    div('display:flex;justify-content:space-between;align-items:center;gap:20px;padding-bottom:14px;border-bottom:1px solid #e3e6ea', '<b>Reduce motion</b>', toggle(true)),
    skeletonList(2),
    gap(2),
    note('Wave off: static skeleton'),
    code('@media (prefers-reduced-motion: reduce)', '  { animation: none }'),
  ),
}
