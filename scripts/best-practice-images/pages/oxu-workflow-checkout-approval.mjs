import { alert, avatar, between, btn, card, center, crop, div, field, h1, h2, icon, problem, small, tag } from '../kit.mjs'
import { app, layer, mini, minis, outline, phoneBar, row2, siteBar, web } from '../nav.mjs'
import { gap } from '../data.mjs'
import { bill, state, steps } from '../flow.mjs'

const ROWS = [['Oslo chair × 2', '$380.00'], ['Delivery', '$12.00'], ['Tax (10%)', '$38.00']]
const h40 = (f) => f.replace('class="input ', 'style="height:46px" class="input ')

export default {
  // Content
  'Hiện tổng chi phí gồm thuế và phí trước khi gửi.': crop(h1('Review your order'), card(bill(ROWS, '$430.00')), btn('Send for approval'), tag('Tax and delivery are already in')),
  'Hiện rõ trạng thái phê duyệt.': crop(between(h1('Order 1042'), state('Waiting')), gap(4), steps(['Sent', 'Approval', 'Ordered'], 1), gap(4), card(div('display:flex;gap:14px;align-items:center', avatar('TB', 48, '#7427c4'), div('', '<b>Waiting for Tom Baker</b>', small('Sent today at 9:42 AM'))))),
  'Thêm phí bất ngờ ở bước cuối.': crop(h1('Your order'), minis(mini('Step 1', { h: 300, style: 'padding:22px 18px' }, bill([['Chairs', '$380']], '$380', 'font-size:17px;')), mini('Last step', { h: 300, style: 'padding:22px 18px' }, bill([['Chairs', '$380'], ['Service', '$25', 'color:#b91c1c;font-weight:600'], ['Handling', '$25', 'color:#b91c1c;font-weight:600']], '$430', 'font-size:17px;'))), problem('Where did this $50 come from?')),

  // Behavior
  'Lưu giỏ hàng và đơn nháp.': crop(h1('Your drafts'), row2('Office chairs', '2 items · Saved 2 minutes ago', btn('Continue', 'primary', 'sm')), row2('Meeting room', '5 items · Saved yesterday', btn('Continue', 'outline', 'sm')), row2('New laptops', '3 items · Saved April 12', btn('Continue', 'outline', 'sm')), tag('Saved after every change')),
  'Thông báo cho người dùng khi trạng thái thay đổi.': crop(h1('Notifications'), alert('ok', '<b>Order 1042 is approved</b><br>Tom Baker approved it 5 minutes ago.'), row2('Order 1042 is waiting', 'Sent to Tom Baker · 1 hour ago', icon('clock', 26, '#5a626b')), row2('Order 1038 has arrived', 'Left at the front desk · Yesterday', icon('box', 26, '#5a626b')), tag('Also sent by email')),
  'Mất giỏ hàng khi đơn bị từ chối.': crop(between(h1('Order 1042'), state('Rejected')), alert('bad', 'Tom Baker rejected your order.'), gap(8), center(icon('box', 56, '#8a94a0'), h2('Your cart is empty')), gap(4), problem('I only had to remove one chair.<br>Now I must add 12 items again.')),

  // Layout & positioning
  'Trên desktop, giữ phần tóm tắt đơn hàng luôn hiện.': web(siteBar('Shop', 'Orders'), h1('Checkout'), div('display:flex;gap:24px;align-items:flex-start', div('flex:1;display:flex;flex-direction:column;gap:14px', h40(field('Name', 'Jane Miller')), h40(field('Office', 'Acme, Hanoi')), h40(field('Needed by', 'April 30, 2027'))), div('width:246px;position:relative', card(bill([['Chairs', '$380'], ['Delivery', '$12'], ['Tax', '$38']], '$430'), btn('Send', 'primary').replace('height', 'height')), outline('inset:-9px'))), tag('Stays in view as you scroll')),
  'Trên mobile, dùng một cột.': app(phoneBar(), h1('Checkout'), h40(field('Office', 'Acme, Hanoi')), h40(field('Needed by', 'April 30, 2027')), bill([['Chairs', '$380'], ['Delivery and tax', '$50']], '$430'), btn('Send for approval')),
  'Giấu tổng tiền dưới màn hình đầu.': app(phoneBar(), h1('Checkout'), h40(field('Office', 'Acme, Hanoi')), h40(field('Needed by', 'April 30, 2027')), btn('Send for approval'), problem('How much is it? I have to scroll<br>past the button to find out.'), layer('left:0;right:0;bottom:0;height:46px;border-top:2.5px dashed #a3abb3;display:flex;align-items:center;justify-content:center;gap:8px', icon('down', 20, '#5a626b'), small('Total is further down'))),
}
