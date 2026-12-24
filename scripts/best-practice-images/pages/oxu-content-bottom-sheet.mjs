import { btn, code, crop, div, field, h1, icon, lines, problem, speech, tag } from '../kit.mjs'
import { layer, mini, minis, note, outline, tap } from '../nav.mjs'
import { act, handle, onPhone, sheet, sheetHead } from '../surface.mjs'

const SHARE = [['mail', 'Email'], ['chat', 'Message'], ['file', 'Copy link'], ['upload', 'Save file']]
const acts = (n = 4, opts) => SHARE.slice(0, n).map(([i, t]) => act(i, t, opts))
const small = (top, items = 3) => layer(`left:0;right:0;top:${top}px;bottom:0;background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -4px 16px rgba(0,0,0,.18);padding:12px 16px;display:flex;flex-direction:column;gap:14px`, handle, ...Array.from({ length: items }, (_, i) => `<div class="line" style="flex:none;width:${[80, 64, 88, 70, 76, 60][i]}%"></div>`))

export default {
  // Content
  'Nhãn ngắn kèm icon rõ ràng để lướt nhanh.': onPhone(sheet(346, {}, sheetHead('Share via'), ...acts())),
  'Tiêu đề rõ, khớp với hành động của người dùng, ví dụ "Share via" hoặc "Filter results".': onPhone(btn(`${icon('share', 22)}Share`), sheet(256, { scrim: false, style: 'box-shadow:0 -8px 26px rgba(0,0,0,.2)' }, sheetHead('Share via'), outline('left:14px;top:24px;width:140px;height:46px'), ...acts(2, { h: 48 }), tag('Tap “Share”, see “Share via”'))),
  'Form phức tạp hoặc nội dung đọc nhiều trong bottom sheet.': onPhone(sheet(530, {}, sheetHead('New customer'), ...['First name', 'Last name', 'Company', 'Tax number'].map((t) => field(t, '').replace('class="input ', 'style="height:40px" class="input ')), problem('Six more fields to go.<br>One wrong swipe and it’s all gone.'))),
  'Nhãn hành động dài, bị xuống dòng trên mobile.': onPhone(sheet(410, {}, sheetHead('Share via'), act('mail', 'Send a copy of this report to someone by email', { h: 70 }), act('chat', 'Send a link to this report in a chat message', { h: 70 }), act('file', 'Copy the address of this report so you can paste it', { h: 70 }), problem('Too much to read for one tap.'))),

  // Accessibility
  'Đặt `aria-expanded` và thuộc tính modal cho trình đọc màn hình.': crop(h1('Report'), div('display:flex;gap:14px;align-items:center', btn('Share', 'outline', 'sm'), note('aria-expanded="true"')), code('<div role="dialog"', '     aria-modal="true"', '     aria-labelledby="share-title">', '  <h2 id="share-title">Share via</h2>', '</div>'), speech('Share via, dialog')),
  'Có nút đóng rõ ràng cho người dùng không vuốt.': onPhone(sheet(350, {}, sheetHead('Share via'), outline('right:12px;top:22px;width:52px;height:52px'), ...acts(3), tag('Close button, no swipe needed'))),
  'Chỉ cho đóng bằng thao tác kéo.': onPhone(sheet(350, {}, sheetHead('Share via', false), ...acts(3), problem('I can’t swipe. How do I close this?'))),
  'Mục hành động thấp hơn 44–48px.': onPhone(sheet(300, {}, sheetHead('Share via'), div('display:flex;flex-direction:column', ...[...SHARE, ['trash', 'Delete']].map(([i, t]) => act(i, t, { h: 28, size: 17, style: 'border-bottom:1.5px solid #e3e6ea' }))), tap(56, 96, 60), problem('I tapped Message and got Email.')), ),

  // Visual design
  'Thanh kéo (drag handle) nhẹ ở giữa cạnh trên.': onPhone(sheet(350, {}, layer('left:50%;top:6px;width:82px;height:25px;margin-left:-41px;border:2.5px dashed #7427c4;border-radius:8px'), sheetHead('Share via'), ...acts(3), tag('A small, quiet handle'))),
  'Bo tròn hai góc trên, ví dụ bán kính 12–16px.': onPhone(sheet(350, { radius: 20 }, outline('left:2px;top:-8px;width:36px;height:36px'), outline('right:2px;top:-8px;width:36px;height:36px'), sheetHead('Share via'), ...acts(3), tag('16px top corners'))),
  'Góc vuông khiến sheet trông như màn hình toàn phần.': onPhone(sheet(500, { radius: 0, grip: false, scrim: false, style: 'border-top:1.5px solid #cdd3d9' }, sheetHead('Share via', false), ...acts(), problem('Is this a new page?<br>Where did my report go?'))),
  'Hành động tương phản thấp trên nền sheet.': onPhone(sheet(424, {}, sheetHead('Share via'), ...acts(4, { color: '#c5ccd3' }), tag('1.6:1 contrast'), problem('I can hardly see the options.'))),

  // Layout & positioning
  'Gắn sheet vào cạnh dưới màn hình.': onPhone(sheet(340, {}, sheetHead('Share via'), ...acts(3), tag('Touches the bottom edge'), layer('left:6px;right:6px;bottom:0;border-bottom:5px dashed #7427c4'))),
  'Chiều cao modal tối đa 80–90% viewport.': onPhone(sheet(508, { style: 'padding-right:92px' }, sheetHead('Choose a country', false), ...['Brazil', 'Canada', 'France', 'Japan', 'Kenya', 'Vietnam'].map((t) => act('pin', t, { h: 54 })), layer('right:44px;top:0;bottom:0;border-left:3px solid #7427c4'), layer('right:12px;top:220px', tag('85%')), layer('right:32px;top:0;width:26px;border-top:3px solid #7427c4'))),
  'Để cuộn nội dung xung đột với vuốt để đóng.': crop(h1('Report'), minis(mini('I scroll the list', { h: 330, style: 'background:#8b939b' }, small(110, 5), layer('left:96px;top:190px;z-index:8', icon('down', 44, '#006eee')), tap(90, 150, 56)), mini('The sheet closes', { h: 330 }, layer('left:18px;right:24px;top:22px', lines(60, 95, 88, 92, 70)), layer('left:0;right:0;bottom:0;height:34px;background:#fff;border-radius:14px 14px 0 0;box-shadow:0 -4px 16px rgba(0,0,0,.18);display:flex;justify-content:center;padding-top:12px', handle))), problem('I wanted to see the top of the list.')),
  'Đặt hành động quan trọng dưới home indicator hoặc thanh điều hướng dưới.': onPhone(sheet(360, { style: 'padding-bottom:6px' }, sheetHead('Share via'), ...acts(2), problem('I tap Send and my phone goes home.'), '<span style="flex:1"></span>', btn('Send'), layer('left:50%;bottom:9px;width:150px;margin-left:-75px;height:7px;border-radius:4px;background:#0b0c0e;z-index:5'))),
}
