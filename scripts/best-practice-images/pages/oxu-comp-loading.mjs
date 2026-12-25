import { badge, btn, card, code, crop, div, field, h1, h2, icon, p, row, setting, small, speech, tag, toggle } from '../kit.mjs'
import { gap } from '../data.mjs'
import { spinner } from '../nav.mjs'

const busy = (t) => btn(`${spinner(26, 'rgba(255,255,255,.4)', '#fff')}${t}`, 'primary')
const block = (style) => div(`background:#e3e8ed;border-radius:8px;${style}`)
const bar = (w, h = 14) => block(`width:${w}%;height:${h}px;border-radius:${h / 2}px`)

export default {
  'Dùng loading indicator cho hành động ngắn, tối đa 5 giây.': crop(h1('Profile'), field('Name', 'Jane Miller'), field('Email', 'jane@acme.com'), gap(4), busy('Saving…'), gap(2), tag('Short action: 5 s at most')),
  'Với nội dung trang tải trong 1–10 giây, dùng skeleton loader.': crop(h1('Team'), tag('Page content: 1–10 s'), card(row(block('width:56px;height:56px;border-radius:50%;flex:none'), div('flex:1;display:flex;flex-direction:column;gap:10px', bar(55, 16), bar(35))), bar(95), bar(80)), card(row(block('width:56px;height:56px;border-radius:50%;flex:none'), div('flex:1;display:flex;flex-direction:column;gap:10px', bar(50, 16), bar(30))), bar(90), bar(70))),
  'Đặt nhãn truy cập được cho indicator, như “Loading”, và thông báo khi tải xong.': crop(h1('Orders'), row(spinner(40), '<b>Loading orders</b>'), code('<div role="status" aria-label="Loading">'), speech('Loading'), speech('Orders loaded, 12 results')),
  'Tôn trọng tuỳ chọn giảm chuyển động (reduced motion).': crop(h1('Settings'), setting('Reduce motion', 'Device setting', toggle(true)), card(row(icon('retry', 30, '#006eee'), '<b>Saving…</b>'), small('Static icon and text, no spinning')), tag('prefers-reduced-motion: reduce')),
}
