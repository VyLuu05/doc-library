import { between, card, code, crop, cursor, div, h1, h2, icon, keys, lines, problem, row, small, speech, tag } from '../kit.mjs'
import { gap, toast } from '../data.mjs'
import { note } from '../nav.mjs'

// 76 x 44 switch. On = blue track + check on the thumb. Off = grey track + dash on the thumb.
const sw = (on, { ring = false, track, mark, filter = '' } = {}) => {
  const bg = track ?? (on ? '#006eee' : '#66717d')
  const ic = mark ?? (on ? icon('check', 22, '#0058c2') : icon('x', 20, '#4a525a'))
  return `<span style="width:76px;height:44px;border-radius:22px;background:${bg};padding:5px;display:flex;flex:none;${on ? 'justify-content:flex-end;' : ''}${ring ? 'outline:3px solid #006eee;outline-offset:4px;' : ''}${filter}"><i style="width:34px;height:34px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center">${ic}</i></span>`
}
const item = (title, desc, control) => between(div('flex:1;min-width:0', `<b style="font-size:22px">${title}</b>`, desc ? small(desc) : ''), control)

export default {
  // Hành vi
  'Áp dụng thay đổi ngay khi gạt toggle.': crop(h1('Sharing'), div('position:relative', item('Public access', 'Anyone with the link can view', sw(true)), cursor(446, 20)), gap(4), lines(90, 70), gap(2), note('No Save button: it applies right away')),
  'Xác nhận thay đổi bằng phản hồi thị giác rõ ràng, như trạng thái On/Off hoặc một thông báo ngắn.': crop(h1('Sharing'), item('Public access', 'Anyone with the link can view', sw(true)), gap(4), toast('Public access is on'), gap(2), note('Short message confirms the change')),

  // Nhãn
  'Viết nhãn rõ ràng mô tả toggle điều khiển cái gì khi đang bật.': crop(h1('Notifications'), item('Email notifications', 'Send an email for each new comment', sw(true)), '<hr>', item('Weekly summary', 'Send a report every Monday', sw(false)), gap(2), note('Label says what On does')),
  'Dùng câu hỏi hoặc cách nói phủ định trong nhãn toggle.': crop(h1('Notifications'), item('Don’t you want to stop emails?', '', sw(true)), gap(8), problem('If I turn it on, do I get emails or not?')),
  'Dùng nhãn đánh lừa người dùng vào hành động hoặc sự đồng ý không mong muốn.': crop(h1('Privacy'), item('Keep my account safe', 'Also shares your activity with Acme partners', sw(true)), gap(8), problem('I thought this only protected my account.')),
  'Thêm chữ “On”/“Off”; toggle đã tự thể hiện trạng thái.': crop(h1('Notifications'), item('Email notifications', '', row(`<b style="font-size:20px">On</b>`, sw(true))), gap(8), problem('Do I tap the word or the switch?')),

  // Hình thức
  'Đổi màu hoặc icon của toggle.': crop(h1('Notifications'), item('Email notifications', '', sw(true, { track: '#dc2626', mark: icon('bell', 22, '#dc2626') })), gap(8), problem('Red and a bell? Did something go wrong?')),

  // Accessibility
  'Dùng `role="switch"` với `aria-checked`.': crop(h1('Notifications'), item('Email notifications', '', sw(true)), gap(4), code('<button role="switch"', '        aria-checked="true">'), speech('Email notifications, switch, on')),
  'Trạng thái On/Off thể hiện bằng icon và màu, không chỉ màu.': crop(h1('Notifications'), row(sw(false), sw(true), '<span style="width:30px"></span>', sw(false, { filter: 'filter:grayscale(1);' }), sw(true, { filter: 'filter:grayscale(1);' })), gap(2), row(div('width:166px;text-align:center', note('Colour')), '<span style="width:30px"></span>', div('width:166px;text-align:center', note('Greyscale'))), gap(2), small('Off shows a cross, On shows a tick.')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Notifications'), item('Email notifications', 'Send an email for each new comment', sw(true, { ring: true })), gap(10), keys('Tab', '-Go to the switch'), keys('Enter', '-or', 'Space', '-Flip it')),
}
