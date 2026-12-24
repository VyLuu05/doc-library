import {
  alert, badge, between, browser, btn, card, center, crop, cursor, danger, div, field, h1, h2, hr, icon, keycap, lines,
  link, measure, modal, nav, p, problem, push, row, setting, small, speech, stack, tag, toggle,
} from '../kit.mjs'

const mini = (title, on) => setting(title, '', toggle(on))
const dot = (color) => `<span style="width:26px;height:26px;border-radius:50%;background:${color}"></span>`
const sideItem = (t, on) => div(`padding:11px 14px;border-radius:8px;font-size:18px;font-weight:600;${on ? 'background:#e8f2ff;color:#0058c2' : 'color:#434b54'}`, t)

export default {
  // Content
  'Nhóm settings theo chủ đề: Profile, Security, Notifications, Privacy, Connected apps.': crop(
    h1('Account settings'), div('height:4px'),
    nav('user', 'Profile'), nav('shield', 'Security'), nav('bell', 'Notifications'), nav('lock', 'Privacy'), nav('plug', 'Connected apps')),
  'Giải thích tác dụng của mỗi setting trong một dòng ngắn.': crop(
    h1('Notifications'), div('height:4px'),
    setting('Weekly summary', 'Get one email every Monday.', toggle(true)),
    setting('Mentions', 'Alert me when someone tags me.', toggle(true)),
    setting('Product news', 'Hear about new features.', toggle(false))),
  'Hiện giá trị hiện tại của mọi setting.': crop(
    h1('Security'), div('height:4px'),
    setting('Email', 'jane@acme.com', link('Edit')),
    setting('Password', 'Changed 3 months ago', link('Edit')),
    setting('Two-factor authentication', 'On · Authenticator app', link('Edit')),
    setting('Recovery phone', 'Ends in 48', link('Edit'))),
  'Trộn settings bảo mật với nội dung hồ sơ.': crop(
    h1('Profile'), field('Display name', 'Jane Miller'), field('Password', '••••••••••••'), field('Bio', 'Product lead at Acme'),
    setting('Two-factor authentication', '', toggle(false)), problem('Why is my password on my profile?')),
  'Dùng nhãn mơ hồ như "Other settings".': crop(
    h1('Account settings'), div('height:4px'),
    nav('gear', 'General'), nav('gear', 'Other settings'), nav('gear', 'More options'), nav('gear', 'Advanced'),
    problem('Where do I change my password?')),
  'Giấu chức năng xoá tài khoản mà không giải thích hậu quả.': crop(
    h1('Privacy'), div('height:4px'), mini('Public profile', true), mini('Share usage data', false), push(),
    div('position:relative;font-size:15px;color:#9aa3ac;text-align:center', 'Terms &nbsp;·&nbsp; Cookies &nbsp;·&nbsp; <u>Delete account</u> &nbsp;·&nbsp; Version 4.2'),
    problem('What happens to my files if I click this?'), div('height:60px')),

  // Security
  'Yêu cầu xác thực lại trước khi đổi email, mật khẩu hoặc 2FA.': modal(
    [h1('Security'), field('Email', 'jane.miller@acme.com'), btn('Save')].join(''),
    h2('Confirm it’s you'), p('Enter your password to change your email.'), field('Password', '••••••••••', 'focus'),
    row(btn('Cancel', 'outline', 'grow'), btn('Confirm', 'primary', 'grow'))),
  'Xác nhận thay đổi nhạy cảm qua email.': crop(
    row(icon('mail', 30, '#006eee'), stack(0, '<b>OXU Security</b>', small('To jane@acme.com · Now'))), hr(),
    h1('Your password was changed'), p('Changed today at 10:24 on a MacBook in Hanoi.'),
    p('<b>Wasn’t you?</b> Secure your account right away.'), btn('Secure my account')),
  'Hiện các phiên đang hoạt động và cho phép đăng xuất khỏi chúng.': crop(
    h1('Active sessions'), div('height:4px'),
    setting('MacBook · Hanoi', 'Chrome · Active now', badge('This device', 'ok')),
    setting('iPhone · Hanoi', 'OXU app · 2 hours ago', link('Sign out')),
    setting('Windows PC · Da Nang', 'Edge · 3 days ago', link('Sign out')),
    btn('Sign out of all other devices', 'outline')),
  'Đổi email hoặc mật khẩu mà không xác minh.': crop(
    h1('Change email'), field('New email', 'someone@other.com'), btn('Save'), alert('ok', 'Email changed.'),
    problem('No password asked. No link sent.<br>Anyone at this laptop can take over.')),
  'Xoá tài khoản không có bước xác nhận.': crop(
    h1('Account settings'), danger(h2('Delete account'), div('position:relative', btn('Delete account', 'red'), cursor(300, 34))),
    div('height:20px'), alert('bad', 'Your account was deleted.'), problem('One click and everything is gone.')),
  'Mặc định hiện đầy đủ thông tin bí mật như recovery code.': crop(
    h1('Recovery codes'), p('Use a code if you lose your phone.'),
    `<div class="card" style="display:grid;grid-template-columns:1fr 1fr;gap:16px 30px;font:600 22px ui-monospace,Menlo,monospace">${['4F7K-92QX', 'B3MD-71RT', '8HWC-55PL', 'Q2ZN-08VE', 'K6TY-34GA', 'X9JB-67SU'].map((c) => `<span>${c}</span>`).join('')}</div>`,
    problem('Anyone looking at the screen can read them.')),

  // Accessibility
  'Gắn mọi control với một nhãn nhìn thấy được.': crop(
    h1('Profile'), tag('<label for="name">'), field('Display name', 'Jane Miller'),
    tag('<label for="lang">'), field('Language', 'English'), tag('<label for="weekly">'), setting('Weekly summary', '', toggle(true))),
  'Thông báo kết quả lưu bằng live region.': crop(
    h1('Profile'), field('Display name', 'Jane Miller'), btn('Save changes'), alert('ok', 'Changes saved.'),
    tag('aria-live="polite"'), speech('Changes saved.')),
  'Cấu trúc heading rõ ràng cho từng nhóm.': crop(
    row(tag('H1'), h1('Account settings')), hr(),
    row(tag('H2'), h2('Profile')), small('Name, photo and language'), hr(),
    row(tag('H2'), h2('Security')), small('Password, 2FA and active sessions'), hr(),
    row(tag('H2'), h2('Notifications')), small('Email and push alerts')),
  'Chỉ dùng màu để thể hiện bật/tắt.': crop(
    h1('Notifications'), div('height:4px'),
    setting('Weekly summary', '', dot('#2f9e0b')), setting('Mentions', '', dot('#dc2626')), setting('Product news', '', dot('#2f9e0b')), setting('Reminders', '', dot('#dc2626')),
    problem('Which ones are on?')),
  'Tự động lưu mà không có phản hồi.': crop(
    h1('Privacy'), div('height:4px'), mini('Public profile', false),
    div('position:relative', mini('Share usage data', true), cursor(494, 16)), mini('Search engines', false),
    div('height:20px'), problem('Did that save?')),
  'Giữ chặt focus trong dialog xác nhận.': modal(
    [h1('Account settings'), lines(80, 60, 70)].join(''),
    h2('Sign out of all devices?'), p('You’ll need to sign in again everywhere.'), btn('Sign out', 'primary', 'ring'),
    div('display:flex;gap:14px;justify-content:center;padding-top:8px', keycap('Esc', true), keycap('Tab', true)), problem('The keyboard can’t leave this dialog.')),

  // Visual design
  'Tách các nhóm bằng tiêu đề section rõ ràng.': crop(
    h2('Profile'), setting('Display name', 'Jane Miller', link('Edit')), div('height:12px'),
    h2('Security'), setting('Password', 'Changed 3 months ago', link('Edit')), div('height:12px'),
    h2('Notifications'), setting('Weekly summary', 'Every Monday', toggle(true))),
  'Đặt hành động phá huỷ trong danger zone riêng.': crop(
    h2('Privacy'), mini('Public profile', true), mini('Share usage data', false), div('height:8px'),
    danger(div('color:#b91c1c', h2('Danger zone')), p('Deleting your account removes all your files.'), btn('Delete account', 'redline'))),
  'Trạng thái đã lưu / chưa lưu rõ ràng.': crop(
    card(between(h2('Profile'), badge('Unsaved changes', 'warn')), field('Display name', 'Jane M.', 'focus'), btn('Save changes', 'primary', 'sm')),
    card(between(h2('Language'), badge('✓ Saved', 'ok')), field('Display language', 'English'))),
  'Style hành động phá huỷ giống hành động chính.': crop(
    h1('Account settings'), field('Display name', 'Jane Miller'), field('Email', 'jane@acme.com'),
    btn('Save changes'), btn('Delete account'), problem('Which button is safe to press?')),
  'Trộn toggle lưu ngay và nút Save trong cùng một section.': crop(
    h1('Notifications'), div('height:4px'), setting('Mentions', 'Saves right away', toggle(true)), setting('Weekly summary', 'Saves right away', toggle(false)),
    field('Send to', 'jane@acme.com'), btn('Save'), problem('Do my toggles need Save too?')),

  // Layout & positioning
  'Desktop dùng side navigation cho các nhóm, mobile dùng danh sách.': [
    browser(div('display:flex;gap:26px;height:100%', div('width:170px;display:flex;flex-direction:column;gap:4px', sideItem('Profile'), sideItem('Security', true), sideItem('Notifications'), sideItem('Privacy')),
      div('flex:1;display:flex;flex-direction:column;gap:18px', h2('Security'), lines(55, 40), hr(), lines(50, 35), hr()))),
    `<div class="frame" style="left:420px;top:250px;width:264px;height:418px;border-radius:40px 40px 0 0;border-width:11px;border-bottom:0"><div class="in" style="padding:26px 20px;gap:16px">${h2('Settings')}${['Profile', 'Security', 'Notifications', 'Privacy'].map((t) => `<div class="nav" style="font-size:18px;gap:0;padding-bottom:13px"><b>${t}</b>${icon('chevron', 20, '#8a94a0')}</div>`).join('')}</div></div>`,
  ].join(''),
  'Đặt nút Save gần section nó áp dụng.': crop(
    card(h2('Profile'), field('Display name', 'Jane Miller'), btn('Save profile', 'primary', 'sm')),
    card(h2('Email'), field('Email address', 'jane@acme.com'), btn('Save email', 'primary', 'sm'))),
  'Độ rộng nội dung tập trung (42–48rem).': browser(
    div('padding:0 60px;display:flex;flex-direction:column;gap:20px', measure('42–48rem'), h1('Account settings'), field('Display name', 'Jane Miller'), field('Email', 'jane@acme.com'), btn('Save changes'))),
  'Dồn mọi settings vào một trang dài không có anchor.': browser(
    `<div style="position:absolute;right:8px;top:12px;width:9px;height:26px;border-radius:5px;background:#8e9ba8"></div>`,
    h2('Account settings'),
    ...['Display name', 'Photo', 'Language', 'Time zone', 'Password', 'Two-factor', 'Sessions', 'Email alerts'].map((t) => div('display:flex;align-items:center;justify-content:space-between;font-size:18px;border-bottom:1px solid #e3e6ea;padding-bottom:10px;margin-bottom:-4px', t, `<span class="line" style="width:150px"></span>`)),
    problem('40 more settings below, and no way to jump.')),
  'Giấu nút Save dưới màn hình đầu.': crop(
    h1('Profile'), field('Display name', 'Jane Miller'), field('Job title', 'Product lead'), field('Time zone', 'Hanoi (GMT+7)'),
    div('border-top:3px dashed #dc2626;margin-top:6px;padding-top:8px;color:#dc2626;font-weight:600;font-size:18px', 'End of the first screen'),
    div('opacity:.35', btn('Save changes'))),
}
