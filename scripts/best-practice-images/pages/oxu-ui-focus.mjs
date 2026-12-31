import { btn, crop, cursor, div, h1, h2, keys, p, problem, row, small, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

const BLUE = '#026EEE'
const sm = (t, kind = 'primary', style = '') => `<div class="btn sm ${kind}" style="${style}">${t}</div>`
const ring = (color = BLUE) => `outline:2px solid ${color};outline-offset:3px;`
const column = (...c) => div('flex:1;display:flex;flex-direction:column;gap:16px;padding:6px 6px 0', ...c)
const input = (label, value, style = '') => `<div class="field"><label>${label}</label><div class="input" style="${style}">${value}</div></div>`
const panel = (bg, label, ...c) => div(`background:${bg};border-radius:14px;padding:30px 24px 22px;display:flex;flex-direction:column;gap:22px;align-items:flex-start;flex:1`, ...c, `<span style="color:#fff;font-size:17px;font-weight:600">${label}</span>`)

export default {
  'Chỉ hiện ring khi focus bằng **bàn phím**, không hiện khi click chuột.': crop(
    h1('Profile'),
    p('Jane Miller · Acme'),
    gap(6),
    row(
      column(div('position:relative;align-self:flex-start', sm('Save changes', 'primary'), cursor(140, 32)), small('Mouse click: no ring')),
      column(sm('Save changes', 'primary', ring()), row(`<span class="key">Tab</span>`, small('Keyboard: ring'))),
    ),
  ),

  'Bỏ outline focus mà không có cách thể hiện thay thế.': crop(
    h1('Profile'),
    p('Jane Miller · Acme'),
    gap(6),
    row(sm('Back', 'outline'), sm('Save changes', 'primary'), sm('Cancel', 'outline')),
    keys('Tab', '-Pressed 3 times'),
    gap(4),
    problem('I pressed Tab.<br>Where am I now?'),
  ),

  'Đổi viền sang Blue 500 **và** hiện ring.': crop(
    h1('Sign in'),
    input('Email', 'jane@acme.com<b class="caret" style="background:#026EEE"></b>', `border:2px solid ${BLUE};${ring()}`),
    gap(4),
    tag('Border Blue 500 + ring 2px'),
  ),

  'Chỉ dựa vào màu viền để thể hiện focus.': crop(
    h1('Sign in'),
    div('filter:grayscale(1);display:flex;flex-direction:column;gap:18px', input('Name', 'Jane Miller', 'border:2px solid #5e6670'), input('Email', 'jane@acme.com', `border:2px solid ${BLUE}`)),
    tag('Same view without color'),
    gap(2),
    problem('Which field is active?<br>They look the same.'),
  ),

  'Trên nền tối hoặc nền xanh, dùng ring màu **trắng**.': crop(
    h2('Focus on dark and blue'),
    gap(2),
    row(
      panel('#0b0c0e', 'Dark', sm('Open OXU', 'primary', `background:#fff;color:#0b0c0e;${ring('#fff')}`)),
      panel(BLUE, 'Blue', sm('Open OXU', 'primary', `background:#fff;color:#0b0c0e;${ring('#fff')}`)),
    ),
    gap(2),
    tag('Ring: white, 2px'),
  ),
}
