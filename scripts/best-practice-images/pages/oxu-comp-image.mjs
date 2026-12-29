import { badge, card, code, crop, div, fileRow, h1, h2, icon, p, problem, row, silence, small, speech, stack, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { mini, minis } from '../nav.mjs'

// A photo stand-in: blue gradient with an icon. `size` is CSS width/height/aspect-ratio.
const photo = (size, ic = 'image', extra = '', bg = 'linear-gradient(135deg,#0058c2,#4f9bf2)') =>
  `<div style="${size};border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:center;flex:none;${extra}">${icon(ic, 48, '#fff')}</div>`

// Column grid drawn behind the content (4 columns, 16 px gutters).
const GRID = 'display:grid;grid-template-columns:repeat(4,1fr);column-gap:16px'
const cols = () => `<div style="position:absolute;inset:0;${GRID};pointer-events:none;z-index:3">${'<div style="background:rgba(116,39,196,.16)"></div>'.repeat(4)}</div>`
const onGrid = (...c) => div(`position:relative;height:210px;${GRID}`, ...c, cols())

const miniPage = (img, ...rest) => div('padding:14px;display:flex;flex-direction:column;gap:12px', img, ...rest)
const bars = (...w) => w.map((x) => `<div class="line" style="width:${x}%"></div>`).join('')

export default {
  // Chọn ảnh
  'Dùng ảnh riêng, khớp với thông điệp.': crop(h1('Invite your team'), photo('width:100%;height:230px', 'users'), p('Add people so they can work on your Acme projects together.'), gap(2), tag('The photo shows what the text says')),
  'Chỉ xuất những asset cần thiết để trang tải nhanh.': crop(h1('Assets for this page'), fileRow('image', 'hero.webp', '1200 × 675 px · 84 KB', icon('check', 24, '#1d6803')), fileRow('image', 'team.webp', '600 × 338 px · 41 KB', icon('check', 24, '#1d6803')), gap(2), tag('Only the 2 images the page shows'), small('Unused files are left out of the export.')),

  // Tỉ lệ và grid
  'Khoá tỉ lệ ảnh qua các breakpoint. Nếu cần, đặt chiều cao theo bước 8 px.': crop(h1('Same ratio'), minis(
    mini('Desktop', { w: 290, h: 280 }, miniPage(photo('width:100%;aspect-ratio:16/9'), bars(70, 92, 80))),
    mini('Mobile', { w: 200, h: 280 }, miniPage(photo('width:100%;aspect-ratio:16/9'), bars(70, 92, 80)))), gap(2), tag('16:9 on every breakpoint')),
  'Canh kích thước ảnh theo grid.': crop(h1('Image on the grid'), onGrid(photo('grid-column:1/3;height:100%', 'image'), div('grid-column:3/5;display:flex;flex-direction:column;gap:12px;padding-top:4px', h2('Acme dashboard'), p('The image spans columns 1 and 2.'))), gap(2), tag('Edges sit on column edges')),
  'Đặt ảnh lệch khỏi grid bố cục.': crop(h1('Image off the grid'), onGrid(photo('grid-column:1/5;grid-row:1;width:230px;height:100%;margin-left:30px;z-index:1', 'image'), div('grid-column:3/5;grid-row:1;display:flex;flex-direction:column;gap:12px;padding-top:4px', h2('Acme dashboard'), p('The image ignores the columns.'))), gap(4), problem('Nothing lines up. The page looks messy.')),
  'Đổi tỉ lệ ảnh giữa các breakpoint.': crop(h1('Different ratio'), minis(
    mini('Desktop', { w: 290, h: 260 }, miniPage(photo('width:100%;aspect-ratio:16/9'), bars(70, 92, 80))),
    mini('Mobile', { w: 200, h: 260 }, miniPage(photo('width:100%;aspect-ratio:1/1'), bars(70, 92)))), gap(4), problem('The photo changes shape on my phone.')),

  // Alt text
  'Thêm alt text mô tả.': crop(photo('width:100%;height:170px', 'users'), code('<img src="workshop.jpg"', '  alt="Jane presenting the Q3 plan">'), speech('Jane presenting the Q3 plan, image')),
  'Lặp lại chú thích trong alt text. Nếu chú thích đã mô tả đủ ảnh, đánh dấu ảnh là trang trí.': crop(stack(8, photo('width:100%;height:150px', 'users'), small('Jane Miller at the Acme workshop')), code('<img src="workshop.jpg"', '  alt="Jane Miller at the Acme workshop">'), speech('Jane Miller at the Acme workshop, image. Jane Miller at the Acme workshop'), problem('I hear the same sentence twice.')),
  'Bắt đầu alt text bằng “Image of”.': crop(photo('width:100%;height:170px', 'user'), code('<img src="jane.jpg"', '  alt="Image of Jane at her desk">'), speech('Image of Jane at her desk, image'), problem('My reader already says “image”.')),

  // Accessibility
  'Ảnh mang thông tin cần alt text; ảnh trang trí dùng alt rỗng.': crop(
    row(photo('width:110px;height:84px', 'chart'), stack(10, badge('Informative', 'blue'), code('<img alt="Sales up 12%">'), speech('Sales up 12%, image'))),
    '<hr>',
    row(photo('width:110px;height:84px', 'image', '', 'repeating-linear-gradient(45deg,#cfe2fa,#cfe2fa 10px,#e8f2ff 10px,#e8f2ff 20px)'), stack(10, badge('Decorative'), code('<img alt="">'), silence('Skipped by screen reader')))),
  'Đặt chữ quan trọng bên trong ảnh.': crop(
    div('position:relative;width:100%;height:210px;border-radius:10px;background:linear-gradient(135deg,#0058c2,#4f9bf2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#fff;filter:blur(.7px)', '<b style="font-size:34px">Acme Webinar</b>', '<span style="font-size:22px">May 3 · Register today</span>'),
    tag('Date and call to action are pixels'), silence('Reads nothing about the date'), problem('I can’t zoom, select or hear this text.')),
}
