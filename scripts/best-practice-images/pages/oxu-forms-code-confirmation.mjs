import {
  alert, badge, between, browser, btn, center, code, crop, cursor, div, error, h1, h2, icon, keycap, keypad, keys, link, measure, otp, p, phone,
  problem, push, row, silence, small, speech, stack, tag,
} from '../kit.mjs'

const title = h1('Enter your code')
const sent = p('We sent it to <b>+84 ••• ••48</b>.')
const under = (...t) => div('display:flex;gap:14px', ...t.map((x) => div('width:74px;text-align:center;font-size:16px;color:#5a626b;font-weight:600', x)))

export default {
  // Content & usability
  'Autofill SMS bằng `autocomplete="one-time-code"`.': phone(
    h2('Enter your code'), otp('      ', { size: 48, gap: 11, focus: 0 }), div('align-self:center', '<span class="tag" style="font-size:14px">autocomplete="one-time-code"</span>'), push(),
    div('background:#e9edf2;margin:0 -28px;padding:12px;text-align:center;font-size:17px;color:#5a626b', 'From Messages<br><b style="color:#0b0c0e;font-size:22px">482913</b>'), keypad()),
  'Tự nhảy sang ô tiếp theo sau mỗi số.': crop(
    title, sent, otp('482   ', { focus: 3 }), under('', '', '', '', '', ''),
    div('position:absolute;left:255px;top:232px;color:#006eee', '<svg width="110" height="42" viewBox="0 0 110 42" fill="none" stroke="#7427c4" stroke-width="3"><path d="M5 5c10 34 78 34 90 6M84 15l11-5 5 11"/></svg>'),
    div('height:10px'), p('Type <b>2</b> and the cursor moves on by itself.')),
  'Cho dán cả mã.': crop(
    title, sent, otp('482913'), div('display:flex;gap:14px;align-items:center;margin-top:8px', keycap('⌘'), keycap('V'), small('Paste fills all six boxes')), btn('Verify')),
  'Backspace để lùi lại.': crop(
    title, sent, otp('482   ', { focus: 2 }), div('display:flex;gap:14px;align-items:center;margin-top:8px', keycap('⌫ Backspace'), small('Clears this digit, then goes back one box')), btn('Verify')),
  'Ô dễ chạm: tối thiểu 44×44px, khuyến nghị 48×48px.': phone(
    h2('Enter your code'), p('Sent to +84 ••• ••48'), div('display:flex;flex-direction:column;gap:12px;margin-top:26px', measure('48px', '50px').replace('class="tag"', 'class="tag" style="position:relative;top:-24px"'), otp('4     ', { size: 50, gap: 9, focus: 1 })), push(), keypad()),
  'Hiện Resend sau 30–60 giây.': crop(
    title, sent, otp('      ', { focus: 0 }), div('display:flex;gap:12px;align-items:center;color:#5a626b;margin-top:6px', icon('clock', 24), 'Resend code in <b>0:28</b>'), div('height:4px'), '<hr>',
    div('display:flex;gap:12px;align-items:center', small('After 30 seconds'), icon('chevron', 20, '#8a94a0'), link('Resend code'))),
  'Nói rõ mã dài bao nhiêu ký tự.': crop(h1('Enter the 6-digit code'), sent, otp('      ', { focus: 0 }), btn('Verify'), small('The code has 6 numbers and works for 10 minutes.')),
  'Chặn dán hoặc autofill.': crop(
    title, sent, otp('      ', { focus: 0 }), div('display:flex;gap:14px;align-items:center;margin-top:6px', keycap('⌘ V', true), small('Pasting is turned off')), problem('I have to remember six numbers<br>and type them one by one.')),
  'Tự submit trước khi người dùng kịp xem lại.': crop(
    title, sent, otp('482931'), btn('Verifying…', 'primary'), alert('bad', 'Wrong code. 2 tries left.'), problem('Wait, I mistyped the last two!')),
  'Dùng `type="number"` cho ô nhập mã.': crop(
    title, p('Your code is <b>048213</b>.'), code('<input type="number">'),
    div('position:relative', '<div class="input" style="font-size:26px;justify-content:space-between">48213<span style="display:flex;flex-direction:column;font-size:13px;line-height:16px;color:#5a626b"><span>▲</span><span>▼</span></span></div>'), problem('The first 0 is gone,<br>and the arrows change my code.')),
  'Xoá hết các số khi có lỗi.': crop(title, sent, otp('      ', { state: 'bad' }), error('That code is wrong.'), btn('Verify'), problem('Only one digit was wrong.<br>Now I have to type all six again.')),
  'Bắt chờ quá lâu mới cho gửi lại.': crop(title, sent, otp('      '), div('display:flex;gap:12px;align-items:center;color:#5a626b;margin-top:6px', icon('clock', 24), 'Resend code in <b style="font-size:28px;color:#0b0c0e">9:58</b>'), problem('My code never came.<br>I can’t wait ten minutes.')),

  // Accessibility
  'Gom các ô bằng `fieldset` và `legend`.': crop(
    `<div style="border:2.5px dashed #7427c4;border-radius:14px;padding:26px 14px 20px;position:relative;margin-top:14px;display:flex;flex-direction:column;gap:16px"><span class="tag" style="position:absolute;top:-17px;left:14px">&lt;fieldset&gt;</span><div class="row">${h2('Enter your code')}${tag('<legend>')}</div>${otp('482913', { size: 70, gap: 13 })}</div>`,
    speech('Enter your code, group')),
  'Gắn `aria-label` cho từng ô.': crop(title, otp('48    ', { focus: 2 }), tag('aria-label="Digit 3 of 6"'), speech('Digit 3 of 6, edit text'), btn('Verify')),
  'Thông báo lỗi bằng `aria-live`.': crop(title, otp('482931', { state: 'bad' }), error('That code is wrong. Check it and try again.'), tag('aria-live="assertive"'), speech('That code is wrong. Check it and try again.')),
  'Báo tiến độ trong live region.': crop(title, otp('482   ', { focus: 3 }), small('3 of 6 digits entered'), tag('aria-live="polite"'), speech('3 of 6 digits entered')),
  'Hỗ trợ autofill OTP.': crop(
    title, otp('      ', { focus: 0 }),
    div('border:1.5px solid #dbe0e5;border-radius:12px;padding:16px 18px;display:flex;gap:14px;align-items:center;box-shadow:0 10px 26px rgba(0,0,0,.12)', icon('mail', 28, '#006eee'), stack(0, '<b>Fill code 482913</b>', small('From Messages · Now'))),
    speech('Code 482913 available from Messages')),
  'Focus bàn phím di chuyển dễ đoán.': crop(
    title, otp('4829  ', { focus: 4 }), under('1', '2', '3', '4', '5', '6'), keys('←', '-Back one box'), keys('→', '-Next box'), keys('Tab', '-On to Verify'), btn('Verify')),
  'Ẩn ô nhập bằng `aria-hidden`.': crop(title, otp('      '), code('<div aria-hidden="true">'), silence('No boxes found'), problem('Screen readers can’t find the boxes.')),
  'Chỉ dùng focus để thể hiện tiến độ.': crop(title, sent, otp('••••  ', { focus: 4, style: (i) => (i < 4 ? 'color:transparent' : '') }), div('height:6px'), problem('Did it take my first four digits?')),
  'Chặn di chuyển bằng Tab.': crop(title, otp('482   ', { focus: 3 }), div('display:flex;gap:14px;align-items:center;margin-top:6px', keycap('Tab', true), small('Nothing happens')), btn('Verify', 'outline'), problem('I can’t reach the Verify button.')),
  'Giữ chặt focus.': crop(
    title, otp('482913', { focus: 5 }), div('display:flex;gap:14px;align-items:center;margin-top:6px', keycap('Tab', true), keycap('Shift Tab', true), keycap('Esc', true)), link('Use another method'), btn('Verify', 'outline'), problem('The keyboard is stuck in the last box.')),

  // Visual design
  'Viền ô rõ ràng.': crop(title, sent, otp('      ', { style: () => 'border:2.5px solid #5a6672' }), tag('3:1 contrast or more'), btn('Verify')),
  'Trạng thái focus đậm.': crop(title, sent, otp('48    ', { focus: 2, style: (i) => (i === 2 ? 'border-width:5px;box-shadow:0 0 0 7px #bcd8fb' : '') }), div('height:4px'), p('You always see where the next digit goes.')),
  'Đánh dấu ô đã điền.': crop(title, sent, otp('4829  ', { focus: 4, style: (i) => (i < 4 ? 'background:#e8f2ff;border-color:#006eee' : '') }), small('4 of 6 digits entered'), btn('Verify')),
  'Các ô đều nhau và thẳng hàng.': crop(
    title, sent, div('position:relative;padding:16px 0', '<div style="position:absolute;left:-10px;right:0;top:15px;border-top:2px dashed #7427c4"></div><div style="position:absolute;left:-10px;right:0;bottom:15px;border-top:2px dashed #7427c4"></div>', otp('482913')), tag('Same size, same gap'), btn('Verify')),
  'Thêm dấu ngăn nhóm cho mã dài.': crop(h1('Enter the 8-digit code'), p('Check your authenticator app.'), otp('48291305', { size: 52, gap: 10, split: 4 }), btn('Verify'), small('Two groups of four are easier to read and check.')),
  'Thu nhỏ vùng chạm.': phone(h2('Enter your code'), p('Sent to +84 ••• ••48'), otp('48    ', { size: 24, gap: 6, focus: 2 }), div('display:flex', '<span class="tag">24px</span>'), problem('I keep tapping the wrong box.'), push(), keypad()),
  'Chỉ dựa vào màu.': crop(title, sent, otp('482931', { style: () => 'border-color:#dc2626;border-width:3px' }), div('height:58px'), btn('Verify'), problem('The boxes turned red. What’s wrong?')),
  'Để các ô cách nhau quá xa.': browser(h2('Enter your code'), div('height:10px'), otp('482913', { size: 44, gap: 55 }), div('height:20px'), btn('Verify'), problem('It doesn’t look like one code.')),

  // Layout & positioning
  'Trên mobile, nhóm ô căn giữa, dễ bấm bằng ngón cái.': phone(center(h2('Enter your code'), p('Sent to +84 ••• ••48')), div('height:20px'), div('display:flex;justify-content:center', otp('48    ', { size: 48, gap: 11, focus: 2 })), center(link('Resend code')), push(), keypad()),
  'Helper text (thông tin nơi nhận mã) đặt dưới các ô.': crop(title, otp('      ', { focus: 0 }), div('border:2.5px dashed #7427c4;border-radius:10px;padding:12px 14px', p('We sent a code to <b>+84 ••• ••48</b>. It works for 10 minutes.')), btn('Verify')),
  'Lỗi hiện ngay dưới nhóm ô.': crop(title, sent, otp('482931', { state: 'bad' }), error('That code is wrong. Check it and try again.'), btn('Verify')),
  'Resend đặt gần helper text hoặc lỗi.': crop(title, otp('482931', { state: 'bad' }), between(error('That code has expired.'), link('Resend code')), btn('Verify'), small('Sent to +84 ••• ••48')),
  'Kéo giãn nhóm ô trên layout rộng.': browser(h2('Enter your code'), div('display:flex;gap:10px', ...'482913'.split('').map((d) => div('flex:1;height:58px;border:2px solid #aab4bf;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:600', d))).replace('gap:10px', 'gap:10px;margin:0 -24px'), measure('100% of the page').replace('width:100%', 'width:calc(100% + 48px);margin-left:-24px'), div('height:10px'), btn('Verify'), problem('My eyes have to cross the whole page.')),
  'Đặt nhãn xa các ô nhập.': crop(h2('Enter your code'), div('height:190px;border-left:3px dashed #dc2626;margin-left:12px'), otp('      '), problem('What goes in these boxes?')),
}
