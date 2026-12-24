import {
  badge, between, btn, center, code, crop, cursor, div, error, field, h1, h2, icon, keycap, keys, p, phone, problem, push, row, silence, small, speech, stack, tag,
} from '../kit.mjs'

/** Month / Day / Year boxes */
const parts = (m, d, y, { focus = -1, sep = '/', w = [96, 96, 140], bad, labels, sepStyle = 'color:#66717d' } = {}) => div('display:flex;gap:12px;align-items:flex-end', ...[m, d, y].flatMap((v, i) => [
  i ? `<span style="font-size:28px;line-height:58px;${sepStyle}">${sep}</span>` : '',
  div(`width:${w[i]}px`, labels ? `<div style="font-size:16px;font-weight:600;margin-bottom:6px">${labels[i]}</div>` : '',
    `<div class="input ${focus === i ? 'focus' : ''} ${bad?.includes(i) ? 'bad' : ''}" style="justify-content:center;font-size:22px;padding:0">${v.length === 1 ? `<span class="ghost">${v.repeat(2)}</span>` : v || ''}${focus === i ? '<b class="caret"></b>' : ''}</div>`),
]))
const legend = (t = 'Date of birth') => `<b style="font-size:20px">${t}</b>`
const calendar = (title, right = '') => {
  const days = Array.from({ length: title.startsWith('April') ? 30 : 31 }, (_, i) => `<span style="width:33px;height:33px;justify-self:center;display:flex;align-items:center;justify-content:center;border-radius:50%;${i === 15 ? 'background:#006eee;color:#fff' : ''}">${i + 1}</span>`).join('')
  return `<div style="border:1.5px solid #dbe0e5;border-radius:12px;padding:16px;box-shadow:0 10px 26px rgba(0,0,0,.1)"><div class="row between" style="margin-bottom:10px"><b>‹</b><b>${title}</b><b>›</b></div><div style="display:grid;grid-template-columns:repeat(7,1fr);font-size:18px;text-align:center;gap:3px">${days}</div>${right}</div>`
}
const dateBox = (v, cls = '', extra = '') => `<div class="input ${cls}" style="justify-content:space-between;font-size:22px"><span>${v}</span><span class="row" style="gap:12px">${extra}${icon('calendar', 26, '#5a626b')}</span></div>`
const labelled = (label, box, hint = '') => div('display:flex;flex-direction:column;gap:8px', `<b style="font-size:18px">${label}</b>`, box, hint ? small(hint) : '')

export default {
  // Content & usability
  'Hiện định dạng mong đợi gần trường nhập.': crop(h1('Your details'), field('Full name', 'Jane Miller'), labelled('Date of birth', '<div class="input focus" style="font-size:22px">04<b class="caret"></b></div>', 'Use MM/DD/YYYY, for example 04/16/1990'), btn('Continue')),
  'Dùng `<input type="date">` khi phù hợp với quy trình.': crop(h1('Delivery date'), code('<input type="date">'), labelled('Date', dateBox('04/16/2027', 'focus')), calendar('April 2027')),
  'Đặt giới hạn min và max rõ ràng.': crop(h1('Book a visit'), labelled('Visit date', dateBox('06/10/2027'), 'Pick a date from June 1 to June 30, 2027'), code('min="2027-06-01"', 'max="2027-06-30"'), btn('Book visit')),
  'Với ô nhập tách phần, tự nhảy ô và kiểm tra cả ngày.': crop(
    h1('Date of birth'), parts('02', '30', '1990', { bad: [0, 1] }), error('February 1990 has only 28 days.'), '<hr>', small('Each box moves on when full. Then we check the date.'), btn('Continue')),
  'Bắt người dùng đoán định dạng.': crop(h1('Your details'), labelled('Date', '<div class="input bad" style="font-size:22px">16/04/1990</div>'), error('Invalid date.'), btn('Continue'), problem('Day first or month first?')),
  'Bắt nhập YYYY-MM-DD trong form thông thường.': crop(h1('Your details'), labelled('Date of birth', '<div class="input bad" style="font-size:22px">April 16, 1990</div>'), error('Use the format YYYY-MM-DD.'), btn('Continue'), problem('Nobody writes their birthday like that.')),
  'Chặn gõ ngày trực tiếp.': crop(h1('Your details'), labelled('Start date', dateBox('<span class="ghost">Pick from the calendar</span>')), div('display:flex;gap:12px;align-items:center', keycap('0', true), keycap('4', true), keycap('1', true), keycap('6', true)), calendar('April 2027'), problem('I know the date. Let me type it.')),
  'Dùng lịch cho ngày đã biết như ngày sinh.': crop(h1('Date of birth'), div('position:relative', calendar('December 2026'), cursor(20, 24)), problem('I have to go back 440 months<br>to reach April 1990.')),

  // Accessibility
  'Gắn nhãn bằng thuộc tính `for`.': crop(h1('Your details'), tag('<label for="dob">'), labelled('Date of birth', '<div class="input" style="font-size:22px">04/16/1990</div>'), tag('<input id="dob">'), speech('Date of birth, edit text')),
  'Gom các phần bằng `<fieldset>` và `<legend>`.': crop(
    `<div style="border:2.5px dashed #7427c4;border-radius:14px;padding:30px 22px 24px;position:relative;margin-top:14px;display:flex;flex-direction:column;gap:18px"><span class="tag" style="position:absolute;top:-17px;left:14px">&lt;fieldset&gt;</span><div class="row">${h2('Date of birth')}${tag('<legend>')}</div>${parts('04', '16', '1990')}</div>`, speech('Date of birth, group')),
  'Thêm `aria-label` cho từng phần.': crop(h1('Date of birth'), parts('04', '16', '', { focus: 2 }), stack(10, tag('aria-label="Month"'), tag('aria-label="Day"'), tag('aria-label="Year"')), speech('Year, edit text')),
  'Thông báo lỗi bằng `aria-live="polite"`.': crop(h1('Date of birth'), parts('13', '16', '1990', { bad: [0] }), error('Month must be from 01 to 12.'), tag('aria-live="polite"'), speech('Month must be from 01 to 12.')),
  'Hỗ trợ di chuyển bằng phím mũi tên.': crop(h1('Date of birth'), parts('04', '16', '1990', { focus: 1 }), div('height:4px'), keys('←', '→', '-Move between parts'), keys('↑', '↓', '-Change the number'), btn('Continue')),
  'Chỉ để định dạng trong placeholder. Ẩn ký tự ngăn cách với công nghệ hỗ trợ.': crop(
    h1('Your details'), labelled('Date', '<div class="input focus" style="font-size:22px">0416<b class="caret"></b></div>'), small('The placeholder “MM/DD/YYYY” is gone'), div('height:4px'), `<div class="speech">${icon('volume', 24)}<span>“zero four one six…”</span></div>`, problem('What was the format again?')),
  'Tự nhảy ô mà focus không đoán được.': crop(
    h1('Date of birth'), div('position:relative;padding-bottom:62px', parts('1', '', '19', { focus: 2 }).replace('<span class="ghost">11</span>', '1'), '<svg style="position:absolute;left:44px;top:64px" width="320" height="56" viewBox="0 0 320 56" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 7"><path d="M4 4c20 56 270 56 292 6"/></svg>'), problem('I typed one digit and it jumped to the year.')),

  // Visual design
  'Giống style text field của hệ thống.': crop(h1('Your details'), field('Full name', 'Jane Miller'), labelled('Date of birth', '<div class="input">04/16/1990</div>'), field('Email', 'jane@acme.com'), btn('Continue')),
  'Dấu gạch chéo hoặc chấm rõ nhưng nhẹ.': crop(h1('Date of birth'), parts('04', '16', '1990', { sepStyle: 'color:#8a94a0' }), div('height:10px'), small('Or with dots'), parts('16', '04', '1990', { sep: '.', sepStyle: 'color:#8a94a0;font-weight:700' }), btn('Continue')),
  'Làm nổi phần đang được nhập.': crop(h1('Date of birth'), div('height:4px'), parts('04', '1', 'YYYY', { focus: 1 }).replace('<span class="ghost">11</span>', '1').replace('YYYY', '<span class="ghost">YYYY</span>'), div('height:6px'), p('You’re entering the <b>day</b>.'), btn('Continue')),
  'Lỗi dùng màu kèm icon hoặc chữ.': crop(h1('Expiry date'), labelled('Card expires', `<div class="input bad" style="font-size:22px;justify-content:space-between">04/2021${icon('warning', 26, '#dc2626')}</div>`), error('This card has expired. Use another card.'), btn('Continue')),
  'Ẩn nút xoá native.': crop(h1('Filter orders'), labelled('From', dateBox('04/16/2027')), code('::-webkit-clear-button {', '  display: none', '}'), div('display:flex;gap:12px;align-items:center', keycap('⌫'), keycap('⌫'), keycap('⌫')), problem('How do I clear this date?')),
  'Cỡ chữ dưới 16px trên mobile.': phone(
    div('margin:0 -28px;padding:0 0 0 28px;overflow:hidden', div('transform:scale(1.45);transform-origin:0 0;height:240px;width:420px', '<b>Date of birth</b>', '<div class="input focus" style="margin-top:10px;font-size:12px;height:44px">04/16/1990</div>', div('margin-top:14px', '<span class="tag">12px</span>'))).replace('<div style="margin:0', '<div data-bleed style="margin:0'),
    div('height:20px'), problem('The page zooms in by itself<br>every time I tap the field.')),

  // Layout & positioning
  'Gợi ý định dạng đặt dưới trường.': crop(h1('Your details'), labelled('Date of birth', '<div class="input" style="font-size:22px"></div>'), div('border:2.5px dashed #7427c4;border-radius:9px;padding:9px 13px;margin-top:-6px', small('MM/DD/YYYY, for example 04/16/1990')), btn('Continue')),
  'Các phần ngày nằm trên một dòng.': phone(h2('Date of birth'), div('height:4px'), parts('04', '16', '1990', { w: [74, 74, 116] }), small('Month / Day / Year'), btn('Continue')),
  'Lỗi hiện dưới ô nhập.': crop(h1('Your details'), labelled('Date of birth', '<div class="input bad" style="font-size:22px">04/16/2090</div>'), error('Enter a date in the past.'), field('Email', 'jane@acme.com'), btn('Continue')),
  'Để ô năm rộng bằng ô ngày và tháng.': crop(h1('Date of birth'), parts('04', '16', '199', { w: [66, 66, 66], focus: 2 }).replace('199<b', '<span style="overflow:hidden;width:38px">1990</span><b'), div('height:10px'), tag('Same width for 2 and 4 digits'), problem('The year doesn’t fit.')),
  'Gắn nhãn riêng cho từng phần (dùng một legend cho cả nhóm).': crop(
    h1('Your details'), parts('04', '16', '1990', { labels: ['Birth month', 'Birth day', 'Birth year'], w: [112, 112, 140] }), `<div class="speech">${icon('volume', 24)}<span>“Birth month… Birth day… Birth year…”</span></div>`, problem('Three labels for one date.')),
}
