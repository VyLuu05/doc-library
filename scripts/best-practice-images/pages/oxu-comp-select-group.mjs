import { btn, code, crop, div, h1, keys, phone, problem, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { outline } from '../nav.mjs'

const dot = (on) => `<span style="width:24px;height:24px;border-radius:50%;flex:none;border:2px solid ${on ? '#006eee' : '#66717d'};background:${on ? 'radial-gradient(circle,#006eee 0 6px,#fff 7px)' : '#fff'}"></span>`
const sq = (on) => `<span style="width:24px;height:24px;border-radius:6px;flex:none;border:2px solid ${on ? '#006eee' : '#66717d'};background:${on ? '#006eee' : '#fff'};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:16px;font-weight:700">${on ? '✓' : ''}</span>`
/** Selectable tile. opts: on, desc, mark (indicator), w, ring, style. */
const tile = (label, { on = false, desc = '', mark = dot, w = '100%', ring = false, style = '' } = {}) =>
  div(`display:flex;gap:14px;align-items:${desc ? 'flex-start' : 'center'};width:${w};flex:none;border:${on ? '2.5px solid #006eee;background:#f3f8ff' : '1.5px solid #66717d;background:#fff'};border-radius:11px;padding:12px 16px;${ring ? 'outline:3px solid #006eee;outline-offset:3px;' : ''}${style}`,
    mark(on), div('min-width:0', `<b style="font-size:19px;line-height:24px;display:block;white-space:nowrap">${label}</b>`, desc && small(desc)))
const list = (...c) => div('display:flex;flex-direction:column;gap:10px;position:relative', ...c)
const wrap = (...c) => div('display:flex;flex-wrap:wrap;gap:10px;position:relative', ...c)
const legend = (t) => `<b style="font-size:20px">${t}</b>`
const gap32 = () => div('height:32px;display:flex;align-items:center;gap:12px', '<span style="display:block;width:24px;height:32px;border:solid #7427c4;border-width:2px 0;background:linear-gradient(#7427c4,#7427c4) center/2px 100% no-repeat"></span>', tag('32 px').replace('class="tag"', 'class="tag" style="font-size:16px;padding:1px 9px;align-self:center"'))

const plans = (sel = 1, opts = {}) => ['Basic', 'Team', 'Business'].map((n, i) => tile(n, { on: i === sel, desc: ['1 project', '10 projects', 'Unlimited'][i], ...opts }))

export default {
  // When to use
  'Dùng khi việc so sánh và chuyển giữa các lựa chọn mang lại giá trị.': crop(h1('Choose a plan'), list(...['Basic|$9 / month|1 project', 'Team|$29 / month|10 projects', 'Business|$79 / month|Unlimited'].map((s, i) => { const [n, price, d] = s.split('|'); return tile(n, { on: i === 1, desc: `${price} · ${d}` }) })), gap(4), tag('Compare side by side, switch freely')),
  'Dùng cho chỉ một lựa chọn.': crop(h1('Choose a plan'), list(tile('Team', { on: true, desc: '10 projects' })), gap(6), problem('Only one tile. What am I choosing?')),
  'Dùng cho danh sách dài hoặc khi việc chuyển đổi ít giá trị.': crop(h1('Country'), list(...['United States', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Chile', 'Peru', 'Colombia'].map((n, i) => tile(n, { on: i === 0, style: 'padding:6px 16px' }))), gap(4), problem('Too many tiles to compare. I have to scroll.')),

  // Selection
  'Chỉ cho phép chọn một.': crop(h1('Notify me by'), list(tile('Email', { on: true }), tile('SMS'), tile('Push')), gap(4), tag('Pick exactly one')),
  'Cho phép chọn nhiều; hãy dùng checkbox.': crop(h1('Notify me by'), small('Select all that apply'), list(tile('Email', { on: true, mark: sq }), tile('SMS', { on: true, mark: sq }), tile('Push', { mark: sq })), gap(4), problem('Two tiles selected. Which one counts?')),

  // Layout
  'Luôn hiện tất cả lựa chọn, xuống dòng khi cần.': crop(h1('Choose a size'), wrap(...['Small', 'Medium', 'Large', 'Extra large'].map((n, i) => tile(n, { on: i === 1, w: 'calc(50% - 5px)' }))), gap(4), tag('Wraps to a new line, nothing hidden')),
  'Giữ khoảng cách dọc 32 px với các component khác.': crop(div('display:flex;flex-direction:column', h1('Choose a plan'), gap32(), list(...plans(1)), gap32(), btn('Continue'))),
  'Giấu lựa chọn trong thanh cuộn ngang trên viewport nhỏ.': phone(h1('Choose a plan'), div('margin:0 -28px;padding-left:28px;overflow:hidden;display:flex;gap:10px', ...['Basic', 'Team', 'Business'].map((n, i) => tile(n, { on: i === 0, w: '190px', desc: ['1 project', '10 projects', 'Unlimited'][i] }))), div('height:8px;margin:0 0 0;border-radius:4px;background:#eceff2;position:relative', '<i style="position:absolute;left:0;top:0;width:55%;height:8px;border-radius:4px;background:#8e9ba8"></i>'), problem('Where is the third plan?')),

  // Accessibility
  'Dùng ngữ nghĩa radio (`role="radiogroup"`) để trình đọc màn hình thông báo đây là lựa chọn duy nhất.': crop(div('position:relative', legend('Plan'), gap(10), list(...plans(1)), outline('inset:-14px')), gap(4), code('<div role="radiogroup" aria-label="Plan">'), speech('Plan, radio group, Team, radio button, 2 of 3, selected')),
  'Mỗi lựa chọn cần nhãn nhìn thấy được.': crop(h1('Choose a plan'), list(...plans(1)), gap(4), tag('Every tile has a visible label')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(h1('Choose a plan'), list(tile('Basic', { on: true, desc: '1 project' }), tile('Team', { desc: '10 projects', ring: true }), tile('Business', { desc: 'Unlimited' })), gap(4), keys('Tab', '-Go to the group'), keys('Enter', '-or', 'Space', '-Select it')),
}
