import { btn, code, crop, div, field, h1, h2, icon, problem, progress, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note } from '../nav.mjs'

// Step indicator: dot + label, joined by a line. `cur` = index of the current step.
// `line` = fixed connector length in px (default: stretch to fill the row).
const dot = (i, cur) => `<span style="width:34px;height:34px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;${i < cur ? 'background:#217403;color:#fff' : i === cur ? 'background:#006eee;color:#fff' : 'border:2px solid #767f89;color:#434b54'}">${i < cur ? icon('check', 19, '#fff') : i + 1}</span>`
const stepper = (names, cur, { line, helper = {} } = {}) => div('display:flex;align-items:flex-start', ...names.map((n, i) => {
  const join = i ? `<i style="${line ? `width:${line}px;flex:none` : 'flex:1;min-width:16px;margin-left:10px;margin-right:10px'};height:3px;margin-top:15px;background:${i <= cur ? '#217403' : '#767f89'}"></i>` : ''
  const label = div('', `<div style="font-size:17px;line-height:34px;white-space:nowrap;font-weight:${i === cur ? 700 : 500};color:${i === cur ? '#0b0c0e' : '#434b54'}">${n}</div>`,
    helper[i] ? `<div style="font-size:16px;line-height:20px;color:#5a626b">${helper[i]}</div>` : '')
  return `${join}${div('display:flex;gap:8px;align-items:flex-start;flex:none', dot(i, cur), label)}`
}))

const NAMES = ['Account', 'Profile', 'Plan', 'Review']
const profile = [h2('Your profile'), field('Full name', 'Jane Miller'), btn('Continue')]

export default {
  // Step indicator
  'Hiện các bước theo thứ tự đánh số, từ trái sang phải hoặc từ trên xuống dưới.': crop(h1('Set up Acme'), gap(6), stepper(NAMES, 1), gap(6), tag('1 → 2 → 3 → 4, left to right')),
  'Dùng nhãn rõ ràng 1–2 từ, tối đa 15 ký tự.': crop(h1('Set up OXU'), gap(6), stepper(['Account', 'Details', 'Review'], 1), gap(6), tag('1–2 words, 15 characters max')),
  'Đặt indicator phía trên nội dung, hoặc bên trái với luồng dọc.': crop(stepper(NAMES, 1), gap(4), ...profile, tag('Indicator sits above the content')),
  'Đánh dấu bước tuỳ chọn bằng “Optional” trong helper text.': crop(h1('Set up Acme'), gap(6), stepper(NAMES, 0, { helper: { 1: 'Optional' } }), gap(6), tag('Helper text under the label')),
  'Dùng step indicator cho form ngắn hoặc luồng ngắn.': crop(stepper(['Email', 'Password', 'Done'], 0), gap(4), h2('Create account'), field('Email', 'jane@acme.com'), field('Password', '••••••••'), btn('Continue'), problem('Two fields. Why do I need three steps?')),
  'Để nhãn ép đường nối; giữ ít nhất 16 px đường phân cách giữa các bước, và nới rộng nhóm nếu cần.': crop(h1('Checkout'), gap(6), stepper(['Shipping address', 'Payment method', 'Review order'], 1, { line: 8 }), gap(6), note('Connector: 8 px, needs 16 px+'), problem('The steps run together.')),

  // Combined
  'Kết hợp hoặc lồng các progress indicator.': crop(h1('Set up Acme'), gap(4), stepper(['Account', 'Profile', 'Plan'], 1), gap(6), div('', small('Uploading photo… 60%'), progress(60)), gap(4), problem('Two bars. Which one is my progress?')),

  // Accessibility
  'Dùng `role="progressbar"` với giá trị hiện tại khi đo được tiến độ.': crop(h2('Uploading report.pdf'), div('', small('60%'), progress(60)), gap(4), code('<div role="progressbar"', '  aria-valuenow="60"', '  aria-valuemin="0" aria-valuemax="100">'), speech('Upload, progress bar, 60 percent')),
  'Trong step indicator, đánh dấu bước hiện tại và thông báo các bước đã xong.': crop(stepper(NAMES, 1), gap(4), code('<li aria-current="step">Profile</li>'), speech('Profile, current step, 2 of 4'), speech('Account, completed')),
}
