import { btn, crop, div, h1, h2, icon, keycap, p, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note, tap } from '../nav.mjs'

// October 2025 starts on a Wednesday; weeks start on Monday, so two blank cells come first.
const OFFSET = 2
const DAYS = 31
const chev = (flip) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:8px;${flip ? 'transform:rotate(180deg)' : ''}">${icon('chevron', 22, '#4a525a')}</span>`

/** A month grid. sel = selected days, range = [from, to], off = days up to this number are disabled. */
const cal = ({ s = 40, sel = [], today, off = 0, range, focus, foot = '', extra = '' } = {}) => {
  const fs = s >= 40 ? 18 : 16
  const cells = []
  for (let i = 0; i < OFFSET; i++) cells.push('<span></span>')
  for (let d = 1; d <= DAYS; d++) {
    let st = ''
    if (range && d > range[0] && d < range[1]) st += 'background:#e8f2ff;color:#0b4a94;border-radius:0;'
    if (sel.includes(d) || (range && (d === range[0] || d === range[1]))) st += 'background:#006eee;color:#fff;font-weight:600;'
    if (d <= off) st += 'color:#8a94a0;'
    if (d === today) st += 'border:2px solid #006eee;'
    if (d === focus) st += 'outline:3px solid #0b0c0e;outline-offset:1px;'
    cells.push(`<span style="width:${s}px;height:${s}px;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:${fs}px;${st}">${d}</span>`)
  }
  while (cells.length % 7) cells.push('<span></span>')
  const week = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((w) => `<span style="width:${s}px;height:26px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600;color:#5a626b">${w}</span>`).join('')
  return `<div style="position:relative;align-self:flex-start;flex:none;background:#fff;border:1.5px solid #7d8791;border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,.14);padding:10px;display:flex;flex-direction:column;gap:6px">
    <div style="display:flex;align-items:center;justify-content:space-between">${chev(true)}<b style="font-size:18px">October 2025</b>${chev(false)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,${s}px)">${week}${cells.join('')}</div>${foot}${extra}</div>`
}
const calW = (s) => 7 * s + 23

/** Text field with a calendar button inside. */
const dateField = (label, value, { focus = false, ghost = false, ring = false } = {}) =>
  `<div class="field" style="min-width:0"><label>${label}</label><div class="input ${focus ? 'focus' : ''}" style="justify-content:space-between;padding:0 7px 0 18px;${focus ? '' : 'border-color:#7d8791'}"><span class="${ghost ? 'ghost' : ''}">${value}${focus ? '<b class="caret" style="display:inline-block;vertical-align:middle"></b>' : ''}</span><span style="display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:8px;flex:none;${ring ? 'outline:3px solid #006eee;outline-offset:1px' : ''}">${icon('calendar', 24, '#4a525a')}</span></div></div>`

const sm = (t, kind = 'primary') => btn(t, kind, 'sm').replace('class="btn', `${kind === 'outline' ? 'style="border-color:#7d8791" ' : ''}class="btn`)
const keyGroup = (caps, text) => div('display:flex;flex-direction:column;gap:6px', row(...caps.map((c) => keycap(c))), small(text))
const read = (t) => `<span style="display:inline-block;background:#fff;border:1.5px dashed #dc2626;color:#b91c1c;border-radius:8px;padding:8px 14px;font-weight:600;font-size:19px">${t}</span>`

// Cursor tip on the centre of a day (grid starts after padding, head and week row).
const dayAt = (d, s) => { const i = OFFSET + d - 1; return [11.5 + (i % 7) * s + s / 2, 11.5 + 36 + 6 + 26 + Math.floor(i / 7) * s + s / 2] }

export default {
  // Chọn ngày
  'Đóng lịch sau khi chọn một ngày.': crop(h2('Pick a due date'), gap(4),
    row(div('position:relative;flex:none', cal({ s: 34, sel: [15], extra: tap(dayAt(15, 34)[0] - 22, dayAt(15, 34)[1] - 22, 44) }), ''),
      icon('arrow', 30, '#434b54'),
      div('flex:1;min-width:0;display:flex;flex-direction:column;gap:12px', dateField('Due date', '15 Oct'), note('Calendar closed'))), gap(4), p('One pick closes the calendar.')),
  'Hiện nút Cancel và Apply cho khoảng ngày.': crop(h2('Report period'),
    cal({ s: 40, range: [13, 17], foot: `<div style="display:flex;justify-content:flex-end;gap:12px;border-top:1.5px solid #e3e6ea;padding-top:10px">${sm('Cancel', 'outline')}${sm('Apply')}</div>` }),
    tag('Range: confirm with Apply')),
  'Giới hạn ngày chọn được trong khoảng hợp lệ (ví dụ không cho chọn ngày quá khứ khi đặt lịch).': crop(h2('Book a visit'),
    cal({ s: 40, today: 14, off: 13, sel: [] }), tag('Past days are greyed out and can’t be picked')),
  'Bắt người dùng bấm qua nhiều tháng; hãy thêm bộ chọn tháng và năm.': crop(h2('Start date'), p('Booking opens in <b>March 2027</b>'),
    cal({ s: 40, extra: tap(calW(40) - 12 - 18 - 22, 11.5 + 18 - 22, 44) }), problem('17 clicks just to reach March 2027.')),

  // Định dạng
  'Dùng định dạng số dễ hiểu nhầm như 03/04.': crop(h2('Check-in'), dateField('Check-in date', '03/04'), gap(2),
    row(read('3 April?'), read('4 March?')), gap(4), problem('Is it 3 April or 4 March?')),

  // Accessibility
  'Trường có nhãn nhìn thấy được; nút lịch có tên truy cập được, như Choose date.': crop(h2('Schedule'), dateField('Due date', '15 Oct', { ring: true }), gap(2),
    tag('Visible label: Due date'), `<div class="code">&lt;button aria-label="Choose date"&gt;</div>`, speech('Choose date, button')),
  'Phím mũi tên di chuyển giữa các ngày, Page Up / Page Down đổi tháng, Enter để chọn và Esc để đóng lịch.': crop(h2('Keyboard'),
    row(cal({ s: 34, focus: 15, sel: [] }), div('display:flex;flex-direction:column;gap:14px;min-width:0', keyGroup(['←', '→', '↑', '↓'], 'Move between days'), keyGroup(['Page Up', 'Page Down'], 'Change month'), keyGroup(['Enter'], 'Select the day'), keyGroup(['Esc'], 'Close the calendar')))),
  'Thông báo ngày đã chọn đầy đủ (ví dụ “Wednesday, 15 October”).': crop(h2('Pick a date'),
    cal({ s: 40, focus: 15, sel: [15] }), `<div class="code">&lt;button aria-label="Wednesday, 15 October"&gt;</div>`, speech('Wednesday, 15 October')),
  'Người dùng luôn có thể gõ ngày mà không cần mở lịch.': crop(h2('Schedule'), dateField('Due date', '15 Oct 2025', { focus: true }), gap(2),
    row(keycap('1'), keycap('5'), small('Type the date directly')), gap(2), tag('Calendar stays closed'), p('The calendar button is optional.')),
}
