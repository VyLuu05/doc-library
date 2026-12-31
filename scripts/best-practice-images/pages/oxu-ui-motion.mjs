import { between, btn, card, crop, div, h1, h2, icon, lines, p, problem, row, small, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { layer, spinner } from '../nav.mjs'

const BLUE = '#006eee'
const ghostBox = 'border:2px dashed #7a8794;background:transparent'
const tile = (label, style = '', ghost = false) => div(`width:150px;height:96px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:19px;flex:none;${ghost ? ghostBox + ';color:#5a626b' : `background:${BLUE};color:#fff`};${style}`, label)
const col = (...c) => div('display:flex;flex-direction:column;gap:12px;align-items:flex-start', ...c)

// Timeline bar: width in px, label inside the track
const bar = (label, w, color, note) => col(
  div('display:flex;align-items:center;gap:12px', `<b style="font-size:19px">${label}</b>`, note ?? ''),
  div('width:520px;height:34px;border-radius:8px;background:#eceff2;position:relative', div(`width:${w}px;height:34px;border-radius:8px;background:${color}`)))

const slideText = (t, style = '') => div(`font-size:22px;font-weight:600;line-height:1.3;${style}`, t)

const skel = (shimmer) => div('display:flex;flex-direction:column;gap:12px;width:100%', ...[100, 80, 90].map((w) => div(`height:18px;width:${w}%;border-radius:9px;background:${shimmer ? 'linear-gradient(90deg,#e3e8ed 0%,#e3e8ed 25%,#f6f8fa 50%,#e3e8ed 75%,#e3e8ed 100%)' : '#e3e8ed'}`)))

export default {
  'Animate độ mờ và vị trí/tỉ lệ.': crop(h1('Animate'),
    div('display:flex;gap:12px;justify-content:space-between',
      col(tile('Card', 'background:#a6d0f8;color:#0b0c0e'), tag('opacity 0 → 1')),
      col(div('position:relative;width:150px;height:112px', layer('left:0;top:0', tile('', '', true)), layer('left:0;top:16px', tile('Card'))), tag('translateY 16 → 0 px')),
      col(div('width:150px;height:112px;display:flex;align-items:center', tile('Card', 'transform:scale(.9);transform-origin:left center')), tag('scale .9 → 1'))),
    gap(4), p('Cheap for the browser, smooth on any device.')),

  'Animation thoát dài khoảng 70% thời lượng animation vào.': crop(h1('Enter vs exit'), gap(6),
    bar('Enter · 300 ms', 520, BLUE), bar('Exit · 210 ms', 364, '#217403'),
    gap(4), tag('210 ÷ 300 = 70%')),

  'Animate chiều rộng và chiều cao.': crop(h1('Details'),
    div('position:relative;height:236px',
      layer('left:0;top:0;width:420px;height:230px;border:1.5px solid #dbe0e5;border-radius:12px;background:#fff;padding:128px 16px 16px;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,.14)', h2('Invoice 1042'), lines(90, 70)),
      layer('left:0;top:0;width:240px;height:110px;border:2.5px dashed #7427c4;border-radius:12px;z-index:2'),
    ),
    row(tag('width 240 → 420'), tag('height 110 → 230')),
    gap(2), problem('The layout shifts while it resizes.')),

  'Animate nội dung người dùng cần đọc.': crop(h1('Your plan'),
    div('position:relative;height:210px',
      layer('left:0;top:0;right:0', slideText('Your trial ends on May 3.', 'opacity:.25;transform:translateX(0)')),
      layer('left:34px;top:46px;right:0', slideText('Your trial ends on May 3.', 'opacity:.5')),
      layer('left:68px;top:92px;right:0', slideText('Your trial ends on May 3.', 'opacity:.8')),
      layer('left:102px;top:138px;right:0', slideText('Your trial ends on May 3.'))),
    gap(2), problem('The words keep moving. I can’t read them.')),

  'Tự chạy chuyển động không tạm dừng được (Countdown, Carousel trong phần Components).': crop(h1('Offers'),
    card(div('height:120px;border-radius:10px;background:#e8f2ff;display:flex;align-items:center;justify-content:space-between;padding:0 22px', `<b style="font-size:22px">Spring sale: 20% off</b>`, icon('arrow', 28, '#0058c2')),
      between(row(...[1, 0, 0].map((on) => `<i style="width:12px;height:12px;border-radius:50%;background:${on ? BLUE : '#aab4bf'}"></i>`)), small('Next slide in 2 s'))),
    tag('Auto-plays · no pause button'),
    gap(2), problem('It changed before I finished reading.')),

  'Tôn trọng cài đặt giảm chuyển động của thiết bị: thay chuyển động bằng hiệu ứng mờ dần hoặc không animation (hiệu ứng sóng của Skeleton Loader).': crop(h1('Loading'),
    div('display:flex;gap:16px',
      div('flex:1', card(`<b style="font-size:18px">Reduce motion: off</b>`, skel(true), tag('Wave sweeps across'))),
      div('flex:1', card(`<b style="font-size:18px">Reduce motion: on</b>`, skel(false), tag('No wave, still or fade')))),
    gap(2), small('The device setting decides which one people see.')),

  'Chỉ hiện chỉ báo loading sau 300 ms, để thao tác nhanh không chớp spinner.': crop(h1('Loading'),
    div('display:flex;flex-direction:column;gap:22px',
      col(div('display:flex;align-items:center;gap:12px', `<b style="font-size:19px">Quick save · 120 ms</b>`, icon('check', 24, '#217403')),
        div('width:520px;height:34px;border-radius:8px;background:#eceff2', div('width:69px;height:34px;border-radius:8px;background:#217403')), small('Done before 300 ms: no spinner')),
      col(div('display:flex;align-items:center;gap:12px', `<b style="font-size:19px">Slow save · 900 ms</b>`, spinner(26)),
        div('width:520px;height:34px;border-radius:8px;background:#eceff2;position:relative', div(`width:520px;height:34px;border-radius:8px;background:${BLUE}`), layer('left:172px;top:-6px;width:3px;height:46px;background:#7427c4')), div('width:520px;position:relative;height:30px', layer('left:150px;top:0', tag('300 ms: show spinner')))))),
}
