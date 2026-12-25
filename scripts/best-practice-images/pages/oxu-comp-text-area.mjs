import { btn, code, crop, div, icon, problem, silence, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

const GRIP = '<svg style="position:absolute;right:7px;bottom:7px" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#66717d" stroke-width="2" stroke-linecap="round"><path d="M16 5L5 16M16 11l-5 5"/></svg>'

/** The text area box. state: '' | 'focus' | 'bad'. */
const area = (text, { h = 130, state = '', caret = false, grip = true, style = '' } = {}) => {
  const border = { '': '1.5px solid #6b7580', focus: '2.5px solid #006eee;box-shadow:0 0 0 4px #cfe3fc', bad: '2.5px solid #dc2626' }[state]
  return div(`position:relative;height:${h}px;border:${border};border-radius:9px;background:#fff;padding:12px 16px;font-size:20px;line-height:1.45;overflow:hidden;${style}`,
    `<span>${text}</span>${caret ? '<b class="caret" style="display:inline-block;vertical-align:middle"></b>' : ''}`, grip ? GRIP : '')
}
const label = (t) => `<label style="font-weight:600;font-size:18px">${t}</label>`
const helper = (t) => `<span class="small">${t}</span>`
const counter = (t, color = '#5a626b', weight = 400) => `<span style="font-size:18px;color:${color};font-weight:${weight};white-space:nowrap">${t}</span>`
const foot = (left, right = '') => div('display:flex;justify-content:space-between;align-items:flex-start;gap:12px', left, right)
const err = (t) => `<div class="error">${icon('warning', 22)}<span>${t}</span></div>`
const box = (...c) => div('display:flex;flex-direction:column;gap:8px;width:100%', ...c)

const COMMENT = 'Thanks for the update. Could you also add the delivery date to the invoice? I need it for our records.'

export default {
  'Dùng text area cho nội dung nhiều dòng, như bình luận hoặc mô tả.': crop(
    box(label('Comment'), area(COMMENT, { h: 150, state: 'focus' }), foot(helper('Maximum 500 characters'))),
    btn('Post comment', 'primary', 'sm'), gap(2), tag('Long, multi-line text: a text area fits')),

  'Dùng text area cho nội dung một dòng; hãy dùng text input.': crop(
    box(label('Full name'), area('Jane Miller', { h: 190 })), gap(4),
    problem('A huge box for just my name. It looks like I should write more.')),

  'Dùng text area cho số, ngày, mật khẩu hoặc email; hãy dùng text input.': crop(
    box(label('Email'), area('jane@acme.com<br>', { h: 78, state: 'focus', caret: true, grip: false })),
    box(label('Password'), area('Acme-2027!', { h: 78, grip: false })),
    box(label('Date of birth'), area('12/05/1990', { h: 78, grip: false })), gap(2),
    problem('Enter adds a line break to my email, and my password is in plain sight.')),

  'Liên kết nhãn, helper text và thông báo lỗi với trường.': crop(
    box(label('Description'), area('Too short', { h: 100, state: 'bad' }), foot(helper('Maximum 500 characters')), err('Enter at least 20 characters.')),
    code('<textarea aria-describedby="hint error"', '          aria-invalid="true">'),
    speech('Description, edit text, invalid. Maximum 500 characters. Enter at least 20 characters.')),

  'Nếu có giới hạn ký tự, liên kết bộ đếm với trường và chỉ thông báo số còn lại khi gần giới hạn và khi vượt (`aria-live="polite"`), không thông báo sau mỗi lần gõ phím.': crop(
    box(label('Description'), area('Please add the delivery date to every page of the invoice, not only the last one. Thank you!', { h: 120, state: 'focus' }),
      foot(helper('Maximum 100 characters'), counter('8 characters left', '#0b0c0e', 600))),
    code('<textarea aria-describedby="count">', '<span id="count" aria-live="polite">'),
    speech('8 characters left'), silence('Silent at 40/100 while typing')),
}
