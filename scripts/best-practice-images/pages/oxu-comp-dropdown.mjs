import { card, code, crop, div, icon, keys, menu, problem, small, speech, tag, chip } from '../kit.mjs'
import { gap } from '../data.mjs'
import { layer, outline } from '../nav.mjs'

const BORDER = 'border-color:#7d8791'

/** Single-select dropdown field. `value` null = placeholder. */
const dd = (label, value, { state = '', helper = '', err = '', w = '100%', hint = 'Select an option', style = '', clip = false } = {}) => {
  const shown = value === null ? `<span style="color:#5a626b">${hint}</span>` : value
  const inner = clip ? `<span style="overflow:hidden;text-overflow:ellipsis;min-width:0">${shown}</span>` : `<span>${shown}</span>`
  const border = state === '' ? BORDER : ''
  return div(`width:${w};display:flex;flex-direction:column;gap:8px;${style}`,
    `<label style="font-weight:600;font-size:18px;${clip ? 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap' : ''}">${label}</label>`,
    `<div class="input ${state}" style="justify-content:space-between;gap:10px;${border}">${inner}${icon('down', 22)}</div>`,
    helper && `<div class="small" style="${clip ? 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap' : ''}">${helper}</div>`,
    err && `<div class="error" style="${clip ? 'overflow:hidden;white-space:nowrap;text-overflow:ellipsis' : ''}">${icon('warning', 22)}<span style="${clip ? 'overflow:hidden;text-overflow:ellipsis' : ''}">${err}</span></div>`)
}

/** Multi-select dropdown field: tags inside the field. */
const mdd = (label, chips, { w = '100%' } = {}) => div(`width:${w};display:flex;flex-direction:column;gap:8px`,
  `<label style="font-weight:600;font-size:18px">${label}</label>`,
  `<div class="chips" style="${BORDER};justify-content:space-between;flex-wrap:nowrap"><span style="display:flex;gap:9px">${chips.map((c) => chip(c)).join('')}</span>${icon('down', 22)}</div>`)

const list = (...items) => div('border:1.5px solid #dbe0e5;border-radius:11px;padding:7px;background:#fff;box-shadow:0 10px 26px rgba(0,0,0,.12);margin-top:-2px', ...items.map((t) => {
  const on = t.startsWith('*'), hl = t.startsWith('>')
  return `<div class="opt ${hl ? 'hl' : ''} ${on ? 'on' : ''}"><span>${t.replace(/^[*>]/, '')}</span>${on ? icon('check', 22, '#006eee') : ''}</div>`
}))

/** Option list with fixed width whose text is cut. */
const cutList = (w, ...items) => div(`width:${w}px;border:1.5px solid #dbe0e5;border-radius:11px;padding:7px;background:#fff;box-shadow:0 10px 26px rgba(0,0,0,.12);margin-top:-2px`, ...items.map((t) => `<div class="opt"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t}</span></div>`))

const vgap = (t) => div('height:32px;display:flex;align-items:center;gap:12px;flex:none', '<i style="width:22px;height:32px;border:solid #7427c4;border-width:2px 0 2px 3px;display:block;box-sizing:border-box"></i>', tag(t))

const countries = ['Australia', 'Brazil', 'Canada', 'France', 'Germany', 'India', 'Japan']

export default {
  // When to use
  'Dùng dropdown cho danh sách lựa chọn dài hoặc khi thiếu chỗ.': crop(
    dd('Country', null, { state: 'focus', hint: 'Select a country' }),
    div('position:relative;height:319px;overflow:hidden;border-radius:11px;margin-top:-2px', list(...countries.map((c, i) => (i === 2 ? '>' + c : c))), layer('right:7px;top:12px;width:7px;height:150px;border-radius:4px;background:#8e9ba8')),
    tag('40+ countries in one small field'),
  ),
  'Dùng dropdown cho chỉ hai lựa chọn; hãy dùng radio button.': crop(
    dd('Billing', null, { state: 'focus', hint: 'Select billing' }),
    list('Monthly', 'Yearly'),
    gap(10),
    problem('Two choices, and I must click just to see them.'),
  ),
  'Trộn dropdown single-select và multi-select trong cùng một nhóm.': crop(
    card(
      dd('Country', 'France'),
      mdd('Languages', ['English', 'French']),
      dd('Time zone', 'Paris (UTC+1)'),
    ),
    problem('Some fields take one answer, some take many. I can’t tell which.'),
  ),

  // Layout
  'Canh khung trường theo grid.': crop(
    div('position:relative;display:flex;flex-direction:column;gap:32px', dd('Country', 'France'), dd('City', 'Paris'), dd('Time zone', 'Paris (UTC+1)'), outline('left:-12px;right:-12px;top:-12px;bottom:-12px')),
    gap(2),
    tag('Same left edge, same width'),
  ),
  'Giữ 32 px giữa các dropdown để có chỗ cho helper text và thông báo lỗi.': crop(
    div('display:flex;flex-direction:column;gap:0',
      dd('Country', 'France', { helper: 'Where your team is based.' }),
      vgap('32 px'),
      dd('City', null, { state: 'bad', hint: 'Select a city', err: 'Select a city to continue.' })),
  ),
  'Để trường hoặc chữ trong trường phá vỡ canh lề grid.': crop(
    dd('Country', 'France'),
    dd('City', 'Paris', { style: 'margin-left:44px', w: 'calc(100% - 44px)' }),
    dd('Time zone', 'Paris (UTC+1)', { w: '62%' }),
    gap(4),
    problem('The fields don’t line up. This form feels messy.'),
  ),

  // Content
  'Dùng nhãn rõ ràng mô tả các lựa chọn có sẵn.': crop(
    dd('Country of residence', null, { hint: 'Select a country' }),
    dd('Time zone', null, { hint: 'Select a time zone' }),
    gap(4),
    tag('The label names what is in the list'),
  ),
  'Dùng helper text cho hướng dẫn không quan trọng.': crop(
    dd('Time zone', 'Paris (UTC+1)', { helper: 'Used for reminders. You can change it later.' }),
    gap(4),
    tag('Helper text sits under the field'),
  ),
  'Giữ nhãn lựa chọn ngắn để tránh xuống dòng.': crop(
    dd('Date range', 'Last 30 days', { state: 'focus' }),
    list('Today', 'Last 7 days', '*Last 30 days', 'This year'),
    gap(4),
    tag('One short line per option'),
  ),
  'Dùng nhãn, helper text hoặc thông báo lỗi dài hoặc bị cắt.': crop(
    dd('Where should we send the confirmation for this order and the invoice', null, { w: '330px', clip: true, hint: 'Select an address' }),
    dd('Time zone', null, { w: '330px', clip: true, state: 'bad', hint: 'Select a time zone', helper: 'Used for reminders, reports and every email we send you', err: 'Select a time zone so we can schedule your reminders' }),
    gap(4),
    problem('The label and messages are cut off. I can’t read them.'),
  ),
  'Cắt chữ của lựa chọn; làm dropdown đủ rộng để hiện đầy đủ.': crop(
    dd('Office', 'Acme Worldwide Logistics – Eu…', { w: '330px', state: 'focus', clip: true }),
    cutList(330, 'Acme Worldwide Logistics – Eu…', 'Acme Worldwide Logistics – As…', 'Acme Worldwide Logistics – Am…'),
    gap(10),
    problem('The options all start the same. Which one is mine?'),
  ),

  // Accessibility
  'Liên kết nhãn với trường.': crop(
    dd('Country', null, { hint: 'Select a country' }),
    code('<label for="country">Country</label>', '<select id="country">'),
    speech('Country, combo box'),
  ),
  'Hỗ trợ phím mũi tên để di chuyển qua các lựa chọn, Enter để chọn và Esc để đóng.': crop(
    dd('Country', null, { state: 'focus', hint: 'Select a country' }),
    list('Australia', '>Brazil', 'Canada'),
    gap(2),
    keys('↑', '↓', '-Move through options'),
    keys('Enter', '-Select', 'Esc', '-Close'),
  ),
  'Thông báo giá trị đã chọn và số mục đã chọn với multi-select.': crop(
    mdd('Languages', ['English', 'French']),
    gap(2),
    speech('Languages, English, French, 2 items selected'),
  ),
  'Liên kết helper text và thông báo lỗi với trường.': crop(
    dd('Country', null, { state: 'bad', hint: 'Select a country', err: 'Choose a country.' }),
    code('<select id="country"', '  aria-describedby="country-error">'),
    speech('Country, combo box. Choose a country.'),
  ),
}
