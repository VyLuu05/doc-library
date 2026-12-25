import { code, crop, div, h1, icon, phone, problem, row, small, speech, tag, keypad, push } from '../kit.mjs'
import { gap } from '../data.mjs'

// One text input: label, box, then helper text or an error under it.
const fld = (label, value, { state = '', help = '', err = '', lead = '', trail = '', width = '100%', ph = false, labelStyle = '', helpStyle = '', errStyle = '' } = {}) => {
  const ic = (n) => icon(n, 24, '#5a626b')
  const edge = state ? '' : 'border-color:#7d8791;'
  const box = `<div class="input ${state}" style="gap:12px;${edge}">${lead ? ic(lead) : ''}<span class="${ph ? 'ghost' : ''}" style="flex:1;min-width:0">${value}</span>${state === 'focus' ? '<b class="caret"></b>' : ''}${trail ? ic(trail) : ''}</div>`
  const below = err
    ? `<div class="error" style="${errStyle}">${icon('warning', 22)}<span style="${errStyle ? 'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' : ''}">${err}</span></div>`
    : help ? `<div class="small" style="${helpStyle}">${help}</div>` : ''
  return `<div style="width:${width};display:flex;flex-direction:column;gap:8px"><label style="font-weight:600;font-size:18px;${labelStyle}">${label}</label>${box}${below}</div>`
}
const area = (label, value) => `<div style="width:100%;display:flex;flex-direction:column;gap:8px"><label style="font-weight:600;font-size:18px">${label}</label><div class="input" style="border-color:#7d8791;height:104px;align-items:flex-start;padding:14px 18px;white-space:normal;line-height:1.4">${value}</div></div>`
const cut = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;max-width:100%'
// Vertical measure for the space between two fields.
const vgap = (t) => div('height:32px;margin:-18px 0;display:flex;align-items:center;gap:12px;flex:none', '<span style="width:16px;height:32px;border:solid #7427c4;border-width:2px 0;display:flex;justify-content:center;flex:none"><i style="width:2px;background:#7427c4"></i></span>', tag(t))

export default {
  // Kích thước và bố cục
  'Đặt độ rộng trường theo độ dài dự kiến của nội dung. Dùng text area cho chữ nhiều dòng.': crop(
    row(fld('ZIP code', '94103', { width: '170px' }), div('align-self:flex-end;height:56px;display:flex;align-items:center', tag('Short value: short field'))),
    fld('Email address', 'jane@acme.com'),
    area('Message', 'Hi, I would like to move my Acme plan to yearly billing.'),
    tag('Many lines: text area')),
  'Giữ khoảng cách dọc 32 px giữa các text input để có chỗ cho helper text và thông báo lỗi.': crop(
    fld('Full name', 'Jane Miller', { help: 'As shown on your ID.' }),
    vgap('32 px'),
    fld('Email address', 'jane@acme', { state: 'bad', err: 'Enter an email like jane@acme.com.' })),
  'Chỉ dùng một icon, bên trái hoặc bên phải.': crop(
    fld('Email address', 'jane@acme.com', { lead: 'mail' }),
    tag('One icon on the left'),
    gap(10),
    fld('Search projects', 'Acme', { trail: 'search' }),
    tag('Or one icon on the right')),

  // Nội dung
  'Dùng nhãn và helper text để hướng dẫn: hướng dẫn thiết yếu trong nhãn, chi tiết bổ sung trong helper text.': crop(
    fld('Work email (required)', 'jane@acme.com', { help: 'We only use it to send invoices and receipts.' }),
    row(tag('Label: must know'), tag('Helper: nice to know'))),
  'Hỏi thông tin không cần thiết.': crop(
    h1('Get OXU news'),
    fld('Email address', 'jane@acme.com'),
    fld('Date of birth', 'DD/MM/YYYY', { ph: true }),
    fld('Home address', 'Street, city, ZIP', { ph: true }),
    problem('I only want a newsletter. Why all this?')),
  'Cắt nhãn, helper text hoặc thông báo lỗi.': crop(
    fld('Company name as shown on your tax regist…', 'Acme', { state: 'bad', err: 'This name does not match the one on your tax reg…', labelStyle: cut, errStyle: 'width:100%' }),
    gap(4),
    problem('I can’t read what it asks or what to fix.')),
  'Dùng nhãn hoặc helper text nhiều dòng.': crop(
    fld('Please enter the full legal name of the company that will be billed', 'Acme', { help: 'This name will appear on every invoice, receipt and tax document we send to you and your finance team.' }),
    gap(4),
    problem('So much to read for one short answer.')),

  // Nhập số
  'Với nội dung là số, hiện bàn phím số trên mobile. Dùng number input khi phù hợp.': phone(
    h1('Order'),
    fld('Quantity', '12', { state: 'focus' }),
    tag('type="number"'),
    push(),
    keypad()),

  // Accessibility
  'Mỗi trường cần nhãn nhìn thấy được; không dùng placeholder làm nhãn.': crop(
    fld('Full name', 'Jane Miller'),
    fld('Email address', 'jane@acme.com', { ph: true }),
    tag('Label stays visible, placeholder is only an example')),
  'Liên kết helper text và thông báo lỗi với trường.': crop(
    fld('Email address', 'jane@acme', { state: 'bad', err: 'Enter a valid email address.' }),
    code('<input id="email"', '  aria-describedby="email-error">'),
    speech('Email address, invalid entry. Enter a valid email address.')),
  'Dùng đúng `type` và thuộc tính `autocomplete`.': crop(
    fld('Email address', 'jane@acme.com'),
    code('<input type="email" autocomplete="email">'),
    fld('Phone number', '+1 415 555 0142'),
    code('<input type="tel" autocomplete="tel">')),
}
