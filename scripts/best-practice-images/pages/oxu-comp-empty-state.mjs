import { code, crop, div, h1, h2, problem, search, silence, small, speech, tag } from '../kit.mjs'
import { outline, mini } from '../nav.mjs'
import { gap } from '../data.mjs'
import { disc, empty } from '../feedback.mjs'
import { btn } from '../kit.mjs'

const make = btn('Create a report', 'primary', 'sm')
const frame = (...c) => div('border:1.5px solid #cdd3d9;border-radius:12px;padding:30px 24px;display:flex;flex-direction:column;gap:16px', ...c)
const col = (label, ic, title, text, look) => mini(label, { w: 166, h: 250, style: 'padding:22px 8px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center' },
  disc(ic, { size: 60, ...look }), `<b style="font-size:18px;line-height:1.25">${title}</b>`, `<div style="font-size:15px;color:#5a626b;line-height:1.35">${text}</div>`)
const threeRow = (...c) => div('display:flex;justify-content:space-between;gap:14px', ...c)

export default {
  // Nội dung
  'Đưa ra một bước tiếp theo rõ ràng.': crop(h1('Reports'), frame(empty('chart', 'No reports yet', 'Reports appear here after you create one.'), div('position:relative;align-self:center', make, outline('inset:-9px'))), tag('One button, one next step')),
  'Chọn minh hoạ khớp với trường hợp (trống, không có kết quả, lỗi).': crop(h1('Three cases'), threeRow(
    col('Empty', 'chart', 'No reports yet', 'Create your first report.'),
    col('No results', 'search', 'No match for “tax”', 'Try another word.'),
    col('Error', 'plug', 'Can’t load reports', 'Check your connection.', { color: '#b91c1c', bg: '#fdecec' }))),
  'Để vùng trống hoặc chỉ hiện “No data”.': crop(h1('Reports'), div('height:250px;border:1.5px solid #cdd3d9;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#5a626b', 'No data'), gap(2), problem('Why is it empty? What do I do now?')),
  'Đổ lỗi cho người dùng.': crop(h1('Reports'), frame(empty('chart', 'You haven’t done anything', 'You forgot to create a report.', make)), problem('I joined 5 minutes ago!')),

  // Accessibility
  'Đánh dấu minh hoạ là trang trí (alt rỗng).': crop(h1('Reports'), frame(empty('chart', 'No reports yet', 'Reports appear here after you create one.')), code('<img src="empty.svg" alt="">'), silence('Picture skipped. “No reports yet”')),
  'Dùng heading thật cho tiêu đề để người dùng trình đọc màn hình tìm được.': crop(h1('Reports'), frame(empty('chart', 'No reports yet', 'Reports appear here after you create one.')), code('<h2>No reports yet</h2>'), speech('No reports yet, heading level 2')),
  'Sau khi tìm kiếm không có kết quả, thông báo số kết quả.': crop(search('tax'), frame(empty('search', 'No reports match “tax”', 'Check the word or clear filters.')), code('<div role="status">0 results for tax</div>'), speech('0 results for tax')),
}
