import { btn, code, crop, cursor, div, field, h1, icon, keys, problem, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { outline } from '../nav.mjs'

const dot = (on, cls = '') => `<span class="${cls}" style="width:28px;height:28px;border-radius:50%;flex:none;border:2px solid ${on ? '#006eee' : '#66717d'};background:${on ? 'radial-gradient(circle,#006eee 0 7px,#fff 8px)' : '#fff'}"></span>`
const opt = (t, on = false, cls = '', style = '') => div(`display:flex;align-items:center;gap:14px;min-height:42px;${style}`, dot(on, cls), t ? `<span style="line-height:1.3">${t}</span>` : '')
const group = (legend, ...c) => div('display:flex;flex-direction:column;gap:4px', `<b style="font-size:20px;margin-bottom:4px">${legend}</b>`, ...c)
const select = (label, value) => div('display:flex;flex-direction:column;gap:8px', `<b style="font-size:18px">${label}</b>`, div('height:56px;border:1.5px solid #66717d;border-radius:9px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;font-size:20px', `<span>${value}</span>`, icon('down', 22)))
/** Vertical purple measure, exactly 32px tall. */
const gap32 = () => div('height:32px;display:flex;align-items:center;gap:12px', '<span style="display:block;width:24px;height:32px;border:solid #7427c4;border-width:2px 0;background:linear-gradient(#7427c4,#7427c4) center/2px 100% no-repeat"></span>', tag('32 px'))

export default {
  // When to use
  'Dùng khi chỉ được chọn một lựa chọn trong danh sách, ví dụ một lựa chọn bắt buộc.': crop(h1('Delivery'), group('Shipping speed (required)', opt('Standard', true), opt('Express'), opt('Same day')), gap(2), tag('Pick exactly one')),
  'Dùng radio button cho 5 lựa chọn trở xuống; danh sách dài hơn thì dùng dropdown.': crop(group('Plan', opt('Free', true), opt('Starter'), opt('Team'), opt('Business'), opt('Enterprise')), tag('5 options: radio buttons'), gap(4), select('Country', 'United States'), tag('30 options: dropdown')),
  'Dùng radio button khi người dùng được chọn nhiều lựa chọn.': crop(h1('Notifications'), group('Notify me by (select all that apply)', opt('Email', true), opt('SMS'), opt('Push')), gap(4), problem('I want email and SMS. Why only one?')),
  'Cho phép chọn nhiều mục trong một nhóm radio.': crop(h1('Notifications'), group('Notify me by', opt('Email', true), opt('SMS', true), opt('Push')), gap(4), problem('Two are selected. Which one counts?')),
  'Lồng radio button vào nhau.': crop(h1('Payment'), group('Pay with', opt('Credit card', true), opt('Visa', true, '', 'margin-left:44px'), opt('Mastercard', false, '', 'margin-left:44px'), opt('PayPal')), gap(4), problem('Am I choosing one thing or two?')),

  // Labels
  'Viết nhãn ngắn, mang nghĩa khẳng định.': crop(h1('Updates'), group('Email updates', opt('Weekly', true), opt('Monthly'), opt('Never')), gap(2), tag('Short and positive')),
  'Thêm “None” hoặc “Other” khi người dùng cần một lựa chọn dự phòng.': crop(h1('Delivery'), group('Deliver to', opt('Home', true), opt('Office'), opt('Other'), opt('None')), gap(2), tag('Fallback: Other / None')),
  'Dùng nhãn dài, dạng câu hỏi hoặc phủ định.': crop(h1('Updates'), group('Email updates', opt('Do you want weekly updates sent to your inbox?', true), opt('I do not want to receive any emails')), gap(4), problem('I have to reread to understand each option.')),
  'Bỏ nhãn lựa chọn, kể cả khi lựa chọn có vẻ tự giải thích được.': crop(h1('Contact me by'), div('display:flex;flex-direction:column;gap:4px', ...['mail', 'chat', 'mobile'].map((n, i) => div('display:flex;align-items:center;gap:14px;min-height:46px', dot(i === 0), icon(n, 28)))), gap(4), problem('Is that chat or SMS? There is no label.')),

  // Spacing
  'Giữ khoảng cách 32 px với các component xung quanh.': crop(div('display:flex;flex-direction:column', h1('Delivery'), gap32(), group('Shipping speed', opt('Standard', true), opt('Express'), opt('Same day')), gap32(), btn('Continue'))),

  // Accessibility
  'Nhóm các lựa chọn trong `fieldset` có `legend`.': crop(div('position:relative', group('Shipping', opt('Standard', true), opt('Express'), opt('Same day')), outline('inset:-14px')), gap(2), code('<fieldset><legend>Shipping</legend>'), speech('Shipping, Express, radio button, 2 of 3')),
  'Mỗi lựa chọn cần nhãn nhìn thấy được và click được.': crop(h1('Delivery'), div('position:relative', group('Shipping speed', opt('Standard', true), opt('Express'), opt('Same day')), outline('left:-10px;top:31px;width:200px;height:48px'), cursor(142, 44)), gap(2), tag('Click the circle or the label')),
  'Phím mũi tên di chuyển giữa các lựa chọn trong nhóm.': crop(h1('Delivery'), group('Shipping speed', opt('Standard'), opt('Express', true, 'ring'), opt('Same day')), gap(4), keys('↑', '↓', '-Move between options')),
}
