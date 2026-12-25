import { code, crop, cursor, div, h2, icon, keys, problem, small, speech, tag, toggle } from '../kit.mjs'
import { gap } from '../data.mjs'
import { outline } from '../nav.mjs'

// state: 'on' | 'off' | 'mixed'. ring = visible focus ring.
const box = (state = 'off', ring = false) => `<span style="width:28px;height:28px;border-radius:6px;flex:none;display:inline-flex;align-items:center;justify-content:center;${state === 'off' ? 'border:2px solid #6b7580;background:#fff' : 'background:#006eee'}${ring ? ';outline:3px solid #006eee;outline-offset:4px' : ''}">${state === 'on' ? icon('check', 20, '#fff') : state === 'mixed' ? '<i style="width:14px;height:3px;border-radius:2px;background:#fff"></i>' : ''}</span>`
const cb = (label, state = 'off', { ring = false, bold = false, style = '' } = {}) => `<div style="display:flex;align-items:center;gap:14px;min-height:40px;${style}">${box(state, ring)}<span style="font-size:21px;${bold ? 'font-weight:600' : ''}">${label}</span></div>`
const kids = (...c) => div('display:flex;flex-direction:column;gap:6px;padding-left:42px', ...c)
const sw = (label, on) => `<div style="display:flex;align-items:center;justify-content:space-between;min-height:48px;border-bottom:1.5px solid #e3e6ea"><span style="font-size:21px">${label}</span>${toggle(on)}</div>`

export default {
  'Cho phép chọn một hoặc nhiều lựa chọn; dùng checkbox cha để dễ chọn hoặc bỏ chọn tất cả.': crop(h2('Notify me about'), cb('All updates', 'mixed', { bold: true }), kids(cb('Comments', 'on'), cb('Mentions', 'on'), cb('Invoices', 'off')), gap(4), tag('Parent selects or clears all')),
  'Dùng toggle (switch) cho danh sách nhiều lựa chọn liên quan. Hãy dùng checkbox: checkbox cho thấy các mục có liên quan và tốn ít chỗ hơn.': crop(h2('Notify me about'), div('display:flex;flex-direction:column', sw('Comments', true), sw('Mentions', true), sw('Invoices', false), sw('Reports', false)), gap(4), problem('Four switches, one choice. Are they related?')),
  'Mỗi checkbox cần nhãn nhìn thấy được và click được.': crop(h2('Account'), div('position:relative', cb('Email me a weekly summary', 'on'), outline('left:-12px;top:-4px;width:468px;height:48px'), cursor(352, 14)), gap(8), tag('Click the text or the box')),
  'Nhóm các checkbox liên quan trong `fieldset` có `legend`.': crop(div('border:1.5px solid #cdd3d9;border-radius:10px;padding:22px 22px 12px;position:relative;margin-top:8px', '<span style="position:absolute;top:-17px;left:16px;background:#fff;padding:0 8px;font-weight:600;font-size:21px">Notify me by</span>', cb('Email', 'on'), cb('SMS', 'off'), cb('Push', 'off')), code('<fieldset>', '  <legend>Notify me by</legend>'), speech('Notify me by, group. Email, checkbox, checked')),
  'Dùng `aria-checked="mixed"` cho trạng thái indeterminate.': crop(h2('Share with'), cb('Select all', 'mixed', { bold: true }), kids(cb('Jane Miller', 'on'), cb('Acme team', 'off')), code('aria-checked="mixed"'), speech('Select all, checkbox, partially checked')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h2('Terms'), gap(4), cb('I agree to the Acme terms', 'off', { ring: true, style: 'padding-left:6px' }), gap(6), keys('Tab', '-Go to the checkbox'), keys('Space', '-Check or uncheck it')),
}
