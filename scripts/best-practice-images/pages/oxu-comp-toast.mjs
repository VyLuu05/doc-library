import { between, btn, code, crop, cursor, div, h1, h2, icon, keys, p, problem, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { layer, note } from '../nav.mjs'

const KIND = { ok: ['check', '#4ade80'], info: ['info', '#8cc2ff'], bad: ['warning', '#ff9b9b'] }
/** Dark toast: type icon, one short sentence, optional action, close button and countdown bar. */
const toast = (kind, text, { action = '', close = false, bar = null, ring = false, style = '' } = {}) => {
  const [ic, color] = KIND[kind]
  return div(`background:#0b0c0e;color:#fff;border-radius:12px;padding:14px 16px;display:flex;align-items:center;gap:12px;font-weight:500;font-size:19px;line-height:1.35;position:relative;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,.22);${style}`,
    icon(ic, 26, color), `<span style="flex:1">${text}</span>`,
    action ? `<b style="color:#8cc2ff;padding:6px 10px;border-radius:6px;${ring ? 'outline:3px solid #8cc2ff;outline-offset:1px' : ''}">${action}</b>` : '',
    close ? `<span style="display:inline-flex;width:44px;height:44px;margin:-8px -8px -8px 0;align-items:center;justify-content:center;flex:none">${icon('x', 22, '#fff')}</span>` : '',
    bar !== null ? layer('left:0;right:0;bottom:0;height:5px;background:#3a4048', layer(`left:0;top:0;bottom:0;width:${bar}%;background:#8cc2ff`)) : '')
}
const item = (t, meta) => div('border-bottom:1.5px solid #e3e6ea;padding-bottom:10px', `<b>${t}</b>`, small(meta))
const setRow = (t) => between(`<b>${t}</b>`, '<span class="toggle on"><i></i></span>')

export default {
  // Hành động
  'Cho Undo sau hành động đảo ngược được như lưu trữ hoặc xoá.': crop(h1('Projects'), item('Acme website', 'Updated May 2'), item('Acme mobile app', 'Updated Apr 28'), gap(4), toast('ok', 'Project archived.', { action: 'Undo' }), tag('Reversible action: offer Undo')),
  'Dùng icon và màu theo loại toast.': crop(h2('Three toast types'), toast('ok', 'Key created.'), toast('info', 'Export started.'), toast('bad', 'Upload failed.'), gap(2), tag('Icon and color match the type')),

  // Khi nào dùng
  'Dùng toast cho thông tin quan trọng hoặc lỗi cần người dùng quyết định.': crop(h1('Billing'), p('Plan: Team · Acme'), gap(4), toast('bad', 'Your card was declined. Choose another card or your plan ends today.', { bar: 12 }), gap(4), problem('It disappeared before I could decide.')),
  'Hiện toast cho mọi thay đổi nhỏ, như một cài đặt tự lưu.': crop(h2('Preferences'), setRow('Dark mode'), setRow('Compact view'), setRow('Email digest'), gap(2), toast('ok', 'Dark mode saved.', { style: 'padding:10px 14px;font-size:17px' }), toast('ok', 'Compact view saved.', { style: 'padding:10px 14px;font-size:17px' }), toast('ok', 'Email digest saved.', { style: 'padding:10px 14px;font-size:17px' }), problem('A pop-up for every tap is just noise.')),

  // Accessibility
  'Thông báo toast bằng role status; chỉ dùng role alert cho lỗi.': crop(h2('Screen reader'), toast('ok', 'Key created.'), div('display:flex;gap:12px;align-items:center', tag('role="status"'), speech('Key created.')), gap(4), toast('bad', 'Upload failed.', { action: 'Try again' }), div('display:flex;gap:12px;align-items:center', tag('role="alert"'), speech('Alert: Upload failed.'))),
  'Không chuyển focus bàn phím vào toast; nhưng hành động trong toast phải tới được bằng bàn phím.': crop(h1('Project'), div('display:flex;align-items:center;gap:14px', btn('Archive', 'outline', 'sm ring'), note('Focus stays here')), gap(6), toast('ok', 'Project archived.', { action: 'Undo', ring: true }), div('display:flex;align-items:center;gap:12px', tag('Tab reaches Undo'), keys('Tab', '-then', 'Enter'))),
  'Cho đủ thời gian đọc: tạm dừng bộ đếm khi hover và focus, và không bao giờ tự đóng toast lỗi.': crop(h2('Time to read'), div('position:relative', toast('info', 'Export started.', { close: true, bar: 60 }), cursor(380, 30)), tag('Hover or focus: timer paused'), gap(6), toast('bad', 'Upload failed.', { action: 'Try again', close: true }), tag('Error: stays until closed')),
}
