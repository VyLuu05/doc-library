import { btn, code, crop, div, error, h1, keys, problem, speech, tag } from '../kit.mjs'
import { gap, num } from '../data.mjs'
import { layer } from '../nav.mjs'

// Field with an optional error line. `cls` is added to the input box, `label` may hold HTML.
const f = (label, value, { cls = '', err = '', ghost = false, id = '' } = {}) =>
  `<div class="field"><label>${label}</label><div class="input ${cls}" style="${/bad|focus/.test(cls) ? '' : 'border-color:#7d8791'}">${ghost ? `<span class="ghost">${value}</span>` : value}</div>${err ? error(err) : ''}</div>`
const req = (t) => `${t} <span style="font-weight:500;color:#5a626b">(required)</span>`
const numbered = (n, top, html) => div('position:relative', html, layer(`left:-34px;top:${top}px`, num(n)))
const off = (t) => `<div class="btn" style="background:#e3e8ed;color:#8a94a0">${t}</div>`
const EMAIL_ERR = 'Enter a valid email, like jane@acme.com'

export default {
  // Nút gửi
  'Giữ CTA bật khi có lỗi. Ví dụ: chọn “Send” sẽ chuyển focus tới trường lỗi đầu tiên, là trường email.': crop(
    h1('Contact us'),
    f('Name', 'Jane Miller'),
    f('Email', 'jane@acme', { cls: 'bad ring', err: EMAIL_ERR }),
    btn('Send'),
    tag('Send stays on. Focus jumps to Email'),
  ),
  'Vô hiệu hoá CTA.': crop(
    h1('Contact us'),
    f('Name', 'Jane Miller'),
    f('Email', 'jane@acme', { cls: 'bad', err: EMAIL_ERR }),
    off('Send'),
    problem('Send is greyed out. I can’t tell why.'),
  ),

  // Accessibility
  'Mỗi trường cần nhãn nhìn thấy được; không dùng placeholder làm nhãn.': crop(
    h1('Contact us'),
    f('Name', 'Jane Miller'),
    f('Email', 'jane@acme.com', { cls: 'focus' }),
    f('Company', 'Name of your company', { ghost: true }),
    tag('Label stays visible while typing'),
  ),
  'Đánh dấu trường bắt buộc bằng chữ, không chỉ bằng màu hay dấu sao.': crop(
    h1('Contact us'),
    f(req('Name'), 'Jane Miller'),
    f(req('Email'), 'jane@acme.com'),
    f('Company <span style="font-weight:500;color:#5a626b">(optional)</span>', 'Acme'),
    tag('Say “required” in words'),
  ),
  'Khi submit, chuyển focus tới lỗi đầu tiên và liên kết mỗi thông báo lỗi với trường của nó.': crop(
    f('Email', 'jane@acme', { cls: 'bad ring', err: EMAIL_ERR }),
    code('<input aria-describedby="email-error">'),
    speech('Email, invalid entry. Enter a valid email, like jane at acme dot com'),
  ),
  'Giữ thứ tự Tab hợp lý.': crop(
    h1('Contact us'),
    numbered(1, 47, f('Name', 'Jane Miller')),
    numbered(2, 47, f('Email', 'jane@acme.com')),
    numbered(3, 14, btn('Send')),
    gap(2),
    keys('Tab', '-Moves top to bottom'),
  ),
}
