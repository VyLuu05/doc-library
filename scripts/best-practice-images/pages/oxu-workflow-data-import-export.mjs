import { alert, badge, between, btn, center, crop, div, drop, fileRow, h1, h2, icon, keys, link, p, problem, progress, row, small, speech, tag } from '../kit.mjs'
import { outline, siteBar, web } from '../nav.mjs'
import { gap, orders, select, table } from '../data.mjs'
import { choice, steps } from '../flow.mjs'

const title = h1('Import customers')
const map = (a, b, cls = '') => div('display:grid;grid-template-columns:1fr 34px 1.2fr;align-items:center;gap:10px', `<b style="font-size:19px">${a}</b>`, icon('arrow', 24, '#5a626b'), `<div class="${cls}" style="border-radius:9px">${select(b)}</div>`)

export default {
  // Content
  'Nói rõ loại file, giới hạn dung lượng và các cột bắt buộc.': crop(title, drop('', icon('upload', 40, '#006eee'), '<b>Drop your file here</b>', small('CSV or Excel, up to 10 MB'), btn('Choose a file', 'outline', 'sm').replace('class="btn', 'style="align-self:center" class="btn')), div('', '<b>Columns you need</b>', div('display:flex;gap:10px;margin-top:10px', badge('Name'), badge('Email'), badge('Phone'))), link('Download an example file')),
  'Giải thích chuyện gì xảy ra với dữ liệu trùng.': crop(title, p('<b>14 people are already in your list.</b><br>What should we do?'), choice('Update them', 'Replace their old details with the new file.', true), choice('Skip them', 'Keep their old details. Add only new people.'), choice('Add them again', 'You will have 14 people listed twice.'), btn('Continue')),
  'Làm hỏng cả lần import vì vài dòng lỗi mà không giải thích.': crop(title, fileRow('file', 'customers.csv', '1,200 rows', badge('Failed', 'bad')), alert('bad', 'Import failed. 0 rows added.'), btn('Try again', 'outline'), gap(4), problem('Which row is wrong?<br>Why lose the other 1,199?')),

  // Accessibility
  'Thông báo tiến độ và kết quả.': crop(title, between('<b>768 of 1,200 rows</b>', '<b>64%</b>'), div('margin-top:-14px', progress(64)), tag('aria-live="polite"'), speech('Import, 64 percent'), speech('Done. 1,188 rows added, 12 skipped')),
  'Bước ghép cột dùng được bằng bàn phím.': crop(h1('Match your columns'), div('display:grid;grid-template-columns:1fr 34px 1.2fr;gap:10px', small('In your file'), '<i></i>', small('In OXU')), map('Full name', 'Name'), map('Mail', 'Email', 'ring'), map('Tel', 'Phone'), keys('Tab', '-Next column', '↑', '↓', '-Choose')),
  'Chỉ dùng màu để báo dòng lỗi.': crop(title, table(['Name', 'Email', 'Phone'], [['Anna Lee', 'anna@acme.com', '555 0142'], ['Tom Baker', 'tom@acme', '555 0143'], ['Kim Tran', 'kim@acme.com', '555 0144'], ['Joe Park', 'joe@acme.com', '55'], ['Mia Fox', 'mia@acme.com', '555 0146']], { cols: '1fr 1.3fr 1fr', rowStyle: (i) => (i === 1 || i === 3 ? 'background:#fbd5d5;' : '') }), problem('Two rows are red. What do I fix?')),

  // Layout & positioning
  'Dùng wizard cho các bước import.': crop(title, steps(['Upload', 'Match', 'Check', 'Import'], 2), gap(2), h2('Check before you import'), alert('ok', '1,188 rows are ready.'), alert('bad', '12 rows have no email.'), between(btn('Back', 'outline'), btn('Import 1,188 rows'))),
  'Đặt Export gần dữ liệu mà nó xuất ra.': web(siteBar('Orders', 'Customers'), div('position:relative', between(h1('Orders'), btn(`${icon('upload', 20)}Export`, 'outline', 'sm')), outline('right:-9px;top:-9px;width:136px;height:62px')), orders(), tag('Exports the table right below it')),
  'Giấu kết quả import sau khi job chạy xong.': web(siteBar('Orders', 'Customers'), title, gap(16), center(icon('upload', 56, '#8a94a0'), h2('Import a file'), small('CSV or Excel, up to 10 MB')), center(btn('Choose a file', 'outline', 'sm').replace('class="btn', 'style="align-self:center" class="btn')), gap(16), problem('I sent a file 10 minutes ago.<br>Did it work? Nothing here tells me.')),
}
