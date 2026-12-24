import {
  alert, avatar, badge, between, btn, center, code, crop, cursor, div, drop, error, fileRow, h1, h2, icon, keycap, keys, link, p, problem, progress, push, row, silence, small, speech, stack, tag,
} from '../kit.mjs'

const browse = btn('Browse files', 'outline', 'sm').replace('btn ', 'btn mid-btn ').replace('class="', 'style="align-self:center" class="')
const zone = (cls = '', hint = 'PDF, PNG or JPG · Up to 10 MB') => drop(cls, icon('upload', 38, '#006eee'), '<b>Drop files here</b>', browse, hint ? small(hint) : '')
const slim = (cls = '') => drop(cls, div('display:flex;gap:14px;align-items:center', icon('upload', 30, '#006eee'), '<b>Drop files here or</b>', link('browse')))
const photo = (size = 150) => `<span style="width:${size}px;height:${size}px;border-radius:12px;background:linear-gradient(160deg,#8ec5fb 0 55%,#5fae72 55%);flex:none;position:relative;overflow:hidden"><span style="position:absolute;right:20%;top:16%;width:22%;height:22%;border-radius:50%;background:#fde68a"></span></span>`
const ok = badge('✓ Uploaded', 'ok')
const pdf = (right, below) => fileRow('file', 'contract.pdf', '2.4 MB', right, below)
const png = (right, below) => fileRow('image', 'office.png', '1.1 MB', right, below)

export default {
  // Content & usability
  'Hiện loại file và giới hạn dung lượng ngay từ đầu.': crop(h1('Upload documents'), zone('', ''), div('display:flex;gap:10px', badge('PDF, PNG, JPG', 'blue'), badge('Up to 10 MB', 'blue'), badge('5 files max', 'blue')), btn('Send')),
  'Liệt kê file đã chọn với tên, dung lượng và nút xoá.': crop(h1('Upload documents'), slim(), pdf(), png(), fileRow('file', 'invoice-0424.pdf', '640 KB'), btn('Send 3 files')),
  'Có xem trước cho ảnh.': crop(h1('Product photo'), div('display:flex;gap:20px;align-items:center', photo(210), stack(6, '<b>office.png</b>', small('1200 × 1200 px'), small('1.1 MB'), link('Change photo'))), btn('Save photo')),
  'Hiện tiến độ với upload lâu.': crop(h1('Uploading 1 of 2'), fileRow('file', 'product-demo.mp4', '68 of 100 MB · 20 seconds left', '<b>68%</b>', progress(68)), fileRow('file', 'contract.pdf', 'Waiting', ''), btn('Cancel upload', 'outline')),
  'Cho xoá file trước khi gửi.': crop(h1('Upload documents'), pdf(), div('position:relative', fileRow('image', 'wrong-photo.png', '1.1 MB', btn('Remove', 'redline', 'sm')), cursor(462, 42)), div('height:6px'), btn('Send 2 files')),
  'Kiểm tra loại và dung lượng ngay trên trình duyệt.': crop(h1('Upload documents'), slim(), fileRow('file', 'big-video.mov', '240 MB', icon('warning', 26, '#dc2626')), error('This file is over 10 MB. Pick a smaller one.'), small('Checked right away, before any upload starts.')),
  'Kéo thả là phần bổ sung, không phải cách duy nhất.': crop(h1('Upload documents'), btn('Browse files'), center(small('or')), drop('', icon('upload', 34, '#006eee'), '<b>Drop files here</b>'), small('PDF, PNG or JPG · Up to 10 MB')),
  'Ẩn tên file đã chọn.': crop(h1('Upload documents'), slim(), alert('ok', 'File selected.'), btn('Send'), problem('Which file did I pick?')),
  'Tự upload trước khi người dùng xem lại.': crop(h1('Upload documents'), slim(), fileRow('file', 'salary-2026.xlsx', 'Uploaded · Sent to the whole team', ok), problem('That was the wrong file,<br>and everyone has it now.')),
  'Bỏ `<input type="file">` native làm phương án dự phòng.': crop(h1('Upload documents'), code('<div class="uploader"></div>'), div('height:150px;border-radius:12px;background:#eef1f4;display:flex;align-items:center;justify-content:center;color:#5a626b', 'Couldn’t load the uploader'), problem('The script failed.<br>Now there’s no way to add a file.')),
  'Đợi đến lúc submit mới báo file quá lớn.': crop(h1('Upload documents'), fileRow('file', 'big-video.mov', '240 MB', '<b>100%</b>', progress(100)), btn('Send'), error('This file is too large. The limit is 10 MB.'), problem('I waited 12 minutes to hear this?')),
  'Bỏ lựa chọn bấm để duyệt file.': crop(h1('Upload documents'), drop('', div('height:14px'), icon('upload', 44, '#8a94a0'), '<b>Drag files here</b>', small('No other way to add files'), div('height:14px')), problem('I’m on my phone. I can’t drag anything.')),

  // Accessibility
  'Nhãn nhìn thấy được, gắn với input file.': crop(h1('Your application'), tag('<label for="cv">'), h2('Upload your CV'), slim(), tag('<input type="file" id="cv">'), speech('Upload your CV, button')),
  'Vùng thả dùng được bằng bàn phím.': crop(h1('Upload documents'), `<div class="ring" style="border-radius:14px">${zone()}</div>`, div('height:4px'), keys('Tab', '-Go to upload area'), keys('Enter', 'Space', '-Open files')),
  'Thông báo tên file đã chọn bằng `aria-live`.': crop(h1('Upload documents'), slim(), pdf(), tag('aria-live="polite"'), speech('contract.pdf selected, 2.4 megabytes')),
  'Dùng progressbar truy cập được cho trạng thái upload.': crop(h1('Uploading'), fileRow('file', 'contract.pdf', 'Uploading', '<b>60%</b>', progress(60)), code('role="progressbar"', 'aria-valuenow="60"', 'aria-valuemax="100"'), speech('contract.pdf, 60 percent')),
  'Thông báo hoàn tất và lỗi.': crop(h1('Upload documents'), pdf(ok), speech('contract.pdf uploaded'), png(badge('Failed', 'bad')), speech('office.png failed. Try again.')),
  'Nút xoá có nhãn "Remove [filename]".': crop(h1('Upload documents'), fileRow('file', 'contract.pdf', '2.4 MB', `<span class="ring" style="border-radius:6px;padding:6px;display:flex">${icon('trash', 26)}</span>`), tag('aria-label="Remove contract.pdf"'), speech('Remove contract.pdf, button'), png()),
  'Chỉ dựa vào kéo thả.': crop(h1('Upload documents'), drop('', div('height:8px'), icon('upload', 44, '#8a94a0'), '<b>Drag files here</b>', div('height:8px')), div('display:flex;gap:12px;align-items:center', keycap('Tab', true), keycap('Enter', true)), problem('I use a keyboard. How do I add a file?')),
  'Tách nút ra khỏi hỗ trợ bàn phím.': crop(h1('Upload documents'), slim(), btn('Browse files', 'primary'), code('<div class="btn" tabindex="-1">'), div('display:flex;gap:12px;align-items:center', keycap('Tab', true), small('Skips the button')), problem('The keyboard never lands on it.')),
  'Thông báo tiến độ quá dày.': crop(h1('Uploading'), fileRow('file', 'contract.pdf', 'Uploading', '<b>14%</b>', progress(14)), stack(8, ...['11 percent', '12 percent', '13 percent', '14 percent'].map((t) => speech(t).replace('padding', 'x'))), problem('It never stops talking.')),

  // Visual design
  'Vùng thả có viền nét đứt rõ ràng.': crop(h1('Upload documents'), zone(), tag('2px dashed · 3:1 contrast'), btn('Send')),
  'Làm nổi vùng thả khi đang kéo.': crop(h1('Upload documents'), div('position:relative', drop('active', div('height:20px'), icon('upload', 48, '#006eee'), '<b style="color:#0058c2;font-size:24px">Drop to add your file</b>', div('height:100px')), div('position:absolute;left:270px;top:172px;transform:rotate(-4deg);background:#fff;border-radius:11px;box-shadow:0 12px 28px rgba(0,0,0,.25);width:216px', fileRow('file', 'contract.pdf', '2.4 MB', '')), cursor(400, 224)), div('height:20px'), small('PDF, PNG or JPG · Up to 10 MB')),
  'Icon file cho PDF, ảnh và tài liệu.': crop(h1('Your files'), ...[['PDF', '#dc2626', 'contract.pdf', '2.4 MB'], ['PNG', '#7427c4', 'office.png', '1.1 MB'], ['DOC', '#006eee', 'meeting-notes.docx', '86 KB'], ['XLS', '#217403', 'budget.xlsx', '312 KB']].map(([t, c, n, m]) => fileRow('file', n, m).replace(/<span class="ficon">.*?<\/svg><\/span>/, `<span class="ficon" style="background:${c};color:#fff;font-size:15px;font-weight:700">${t}</span>`))),
  'Trạng thái thành công rõ sau khi upload.': crop(h1('Upload documents'), alert('ok', '2 files uploaded.'), pdf(ok), png(ok), btn('Continue')),
  'Trạng thái lỗi có retry.': crop(h1('Upload documents'), pdf(ok), div('border-radius:12px;outline:2px solid #dc2626', png(btn(`${icon('retry', 20)}Retry`, 'outline', 'sm').replace('class="', 'style="align-self:center" class="'))), error('Connection lost. Your file is still here.'), btn('Continue')),
  'Để vùng thả là hành động duy nhất.': crop(h1('Upload documents'), drop('', div('height:34px'), '<b>Drag files here</b>', div('height:34px')), btn('Send', 'outline'), problem('Where’s the button to pick a file?')),
  'Viền tương phản thấp.': crop(h1('Upload documents'), '<div class="drop" style="border-color:#eef1f4;background:#fff;color:#c3cad1"><div style="height:12px"></div>Drop files here<div style="font-size:18px">PDF, PNG or JPG</div><div style="height:12px"></div></div>', tag('1.1:1 contrast'), problem('I can’t see where to drop my file.')),
  'Vùng thả quá nhỏ, khó dùng.': crop(h1('Upload documents'), div('position:relative;height:120px', '<div class="drop" style="width:150px;padding:7px;border-radius:8px;font-size:15px">Drop here</div>', div('position:absolute;left:180px;top:36px;opacity:.9;background:#fff;border-radius:11px;box-shadow:0 12px 28px rgba(0,0,0,.2);width:216px', fileRow('file', 'contract.pdf', '2.4 MB', '')), cursor(300, 82)), problem('I missed the box, and the browser<br>opened my file instead.')),

  // Layout & positioning
  'Danh sách file đặt dưới vùng thả.': crop(h1('Upload documents'), zone(), pdf(), png()),
  'Loại file và giới hạn dung lượng đặt gần input.': crop(h1('Upload documents'), zone('', ''), div('border:2.5px dashed #7427c4;border-radius:9px;padding:9px 13px', small('PDF, PNG or JPG · Up to 10 MB each')), btn('Send')),
  'Với ảnh, hiện ảnh hiện tại cùng các control.': crop(h1('Profile photo'), div('display:flex;gap:26px;align-items:center', avatar('JM', 160), stack(12, btn('Change photo', 'outline', 'sm'), btn('Remove', 'redline', 'sm'))), small('PNG or JPG · Up to 5 MB'), btn('Save')),
  'Đặt nút xoá xa từng file.': crop(h1('Upload documents'), pdf(''), png(''), fileRow('file', 'invoice-0424.pdf', '640 KB', ''), div('height:12px'), btn('Remove', 'redline', 'sm').replace('class="', 'style="align-self:flex-end" class="'), problem('Which file does this remove?')),
  'Chỉ hiện số lượng file (phải hiện tên file).': crop(h1('Upload documents'), slim(), div('font-size:26px;font-weight:600;text-align:center;border:1.5px solid #dbe0e5;border-radius:11px;padding:26px', '3 files selected'), btn('Send'), problem('Which three?')),
}
