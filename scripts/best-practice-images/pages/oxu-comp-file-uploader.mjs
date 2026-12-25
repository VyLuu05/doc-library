import { badge, between, btn, crop, div, drop, error, fileRow, h1, h2, icon, keys, measure, problem, progress, small, speech, stack, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { layer, mini, minis } from '../nav.mjs'

const choose = (cls = '') => btn('Choose file', 'outline', `sm ${cls}`).replace('class="', 'style="align-self:center" class="')
const zone = (...extra) => drop('', icon('upload', 38, '#006eee'), '<b>Drop files here</b>', choose(), ...extra)
const compact = () => drop('', div('display:flex;gap:16px;align-items:center', icon('upload', 30, '#006eee'), '<b>Drop files here</b>', choose()))
const pdf = (right, below) => fileRow('file', 'contract.pdf', '2.4 MB', right, below)
const png = (right, below) => fileRow('image', 'office.png', '1.1 MB', right, below)
const removeBtn = (ring) => `<span class="${ring ? 'ring' : ''}" style="border-radius:6px;padding:9px;display:flex">${icon('trash', 26, '#5a626b')}</span>`

export default {
  // Hành vi
  'Cho phép một hoặc nhiều file, tuỳ theo việc cần làm.': crop(
    between(h2('Profile photo'), tag('<input type="file">')),
    png(),
    gap(6),
    between(h2('Documents'), tag('<input type="file" multiple>')),
    pdf(),
    fileRow('file', 'invoice-0424.pdf', '640 KB'),
  ),
  'Dùng kéo thả trên desktop và button trên mobile.': crop(
    minis(
      mini('Desktop', { h: 400 }, layer('left:0;right:0;top:0;bottom:0;padding:22px 14px;display:flex;flex-direction:column;gap:16px', '<b style="font-size:20px">Upload files</b>', drop('', icon('upload', 34, '#006eee'), '<b style="font-size:19px">Drop files here</b>', '<span style="font-size:17px;color:#5a626b">or</span>', choose()))),
      mini('Mobile', { h: 400 }, layer('left:0;right:0;top:0;bottom:0;padding:22px 14px;display:flex;flex-direction:column;gap:16px', '<b style="font-size:20px">Upload files</b>', btn(`${icon('upload', 22, '#fff')}Upload files`))),
    ),
  ),

  // Nội dung
  'Nói rõ giới hạn dung lượng và loại file.': crop(
    h1('Upload documents'),
    zone(small('PDF, PNG or JPG'), small('Up to 10 MB each · 5 files max')),
  ),

  // Bố cục
  'Dùng độ rộng khác nhau cho vùng thả và các mục file đã tải lên.': crop(
    h1('Upload documents'),
    measure('Drop zone: 526 px'),
    compact(),
    measure('Files: 400 px', '400px'),
    div('width:400px;display:flex;flex-direction:column;gap:12px', pdf(), png()),
    problem('The edges don’t line up.<br>It looks broken.'),
  ),

  // Accessibility
  'Vùng thả cũng phải dùng được bằng bàn phím thông qua nút Choose file.': crop(
    h1('Upload documents'),
    drop('', icon('upload', 38, '#006eee'), '<b>Drop files here</b>', choose('ring')),
    gap(4),
    keys('Tab', '-Go to Choose file'),
    keys('Enter', 'Space', '-Open the file picker'),
  ),
  'Thông báo tiến độ tải lên và lỗi cho trình đọc màn hình.': crop(
    fileRow('file', 'contract.pdf', 'Uploading', '<b>60%</b>', progress(60)),
    speech('contract.pdf, uploading, 60 percent'),
    fileRow('image', 'office.png', 'Over 10 MB', badge('Failed', 'bad')),
    speech('office.png failed. File is over 10 MB.'),
  ),
  'Mỗi hành động xoá cần tên truy cập được có kèm tên file.': crop(
    h1('Upload documents'),
    pdf(removeBtn(true)),
    stack(10, tag('aria-label="Remove contract.pdf"'), speech('Remove contract.pdf, button')),
    png(removeBtn(false)),
  ),
}
