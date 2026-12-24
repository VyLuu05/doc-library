import {
  avatar, badge, between, browser, btn, card, center, crop, cursor, div, field, h1, h2, hr, icon, keycap, lines, link, measure,
  neutralAvatar, p, phone, problem, push, row, setting, small, stack, stat, tag,
} from '../kit.mjs'

const who = (size = 88, extra = '') => row(avatar('JM', size), stack(2, h1('Jane Miller'), small('Product lead · Acme'), extra))
const person = (av, name, role) => div('display:flex;gap:16px;align-items:center', av, stack(0, `<b>${name}</b>`, small(role)))
const empty = (t) => card(h2(t), small('No data'))
const cover = (h, bg = 'linear-gradient(120deg,#7db7f7,#b7a4f0)') => `<div style="height:${h}px;margin:-36px -28px 0;background:${bg}"></div>`
const target = (ic) => `<span style="width:64px;height:64px;border:2.5px dashed #7427c4;border-radius:10px;display:flex;align-items:center;justify-content:center">${icon(ic, 30, '#006eee')}</span>`
const chip = (t) => `<span class="badge" style="font-size:18px;padding:9px 16px">${t}</span>`
const col = (n, t) => div('flex:1;border:1.5px solid #dbe0e5;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:11px', `<span class="badge bad" style="align-self:flex-start">${n}</span>`, `<b style="font-size:18px">${t}</b>`, lines(100, 80, 90))

export default {
  // Content
  'Tên người dùng là H1, đặt lên đầu.': crop(
    row(avatar('JM', 96), stack(2, row(div('font-size:42px;font-weight:700;line-height:1.15', 'Jane Miller'), div('display:flex', tag('H1'))), small('Product lead · Acme'))),
    hr(), h2('About'), lines(95, 88, 60), h2('Projects'), lines(90, 70)),
  'Hồ sơ trống thì gợi ý thêm một đoạn giới thiệu ngắn.': crop(
    who(), div('height:4px'),
    div('border:2px dashed #9cc4f5;background:#f5faff;border-radius:14px;padding:30px;display:flex;flex-direction:column;gap:16px;align-items:center;text-align:center', icon('pencil', 38, '#006eee'), h2('Tell people what you do'), p('One or two sentences is enough.'), btn('Add a short bio'))),
  'Số liệu dễ đọc: 1.2k thay vì 1,234.': crop(
    who(), div('height:6px'), card(row(stat('1.2k', 'Followers'), stat('348', 'Following'), stat('5.6k', 'Views'))), h2('About'), lines(95, 88, 60)),
  'Hiện ngày tham gia để tạo tin cậy.': crop(
    who(), hr(),
    div('display:flex;gap:14px;align-items:center;background:#e8f2ff;border-radius:10px;padding:16px 18px;color:#0b4a94;font-weight:600', icon('calendar', 28), 'Joined March 2023'),
    div('display:flex;gap:14px;align-items:center;padding:0 18px', icon('pin', 28, '#5a626b'), 'Hanoi, Vietnam'), h2('About'), lines(95, 88, 60)),
  'Hiện email khi người dùng chưa đồng ý.': crop(
    who(), hr(), div('display:flex;gap:14px;align-items:center;border:2.5px solid #dc2626;border-radius:10px;padding:15px 18px', icon('mail', 28, '#dc2626'), '<b style="flex:1">jane@acme.com</b>', badge('Public', 'bad')),
    p('Visible to anyone on the web'), div('height:6px'), problem('I never agreed to share this.')),
  'Hiện section trống (chỉ hiện khi có dữ liệu).': crop(who(76), empty('Projects'), empty('Articles'), empty('Awards')),
  'Hiện toàn bộ phần giới thiệu dài mà không có "Show more".': crop(
    who(76), h2('About'),
    '<div data-bleed style="font-size:18px;color:#3f444a;line-height:1.5;height:330px;overflow:hidden">I’m a product lead at Acme, where I look after billing, invoices and payments. Before that I spent six years in support, which taught me to listen first. I started out writing help articles, then moved into research, then into product. I care about clear words, small releases and honest numbers. On weekends I run a book club, bake bread and look after two cats. I have worked with teams in Hanoi, Berlin and Lima, and I still keep in touch with most of them. My first job was in a print shop, where I learned to check everything twice. Since then I have kept a notebook for every project, and I still open the old ones when I get stuck.</div>'),

  // Accessibility
  'Alt text của avatar có tên người dùng.': crop(
    center(div('height:6px'), avatar('JM', 170), div('align-self:center;margin-top:8px', tag('alt="Photo of Jane Miller"')), h1('Jane Miller'), small('Product lead · Acme')),
    `<div class="speech" style="margin-top:6px">${icon('volume', 24)}<span>“Photo of Jane Miller, image”</span></div>`),
  'Tên là H1, các section là H2.': crop(
    row(tag('H1'), h1('Jane Miller')), hr(), row(tag('H2'), h2('About')), lines(95, 70), hr(), row(tag('H2'), h2('Projects')), lines(90, 60), hr(), row(tag('H2'), h2('Activity')), lines(85)),
  'Hành động focus được và nhìn thấy được bằng bàn phím.': crop(
    who(), div('height:6px'), row(btn('Message', 'primary', 'grow ring'), btn('Follow', 'outline', 'grow')), div('height:10px'),
    div('display:flex;gap:14px;align-items:center', keycap('Tab'), small('Next'), keycap('Enter ↵'), small('Open')), hr(), lines(95, 88, 60)),
  'Ngày dùng thẻ `<time>` có `datetime`.': crop(
    who(), hr(), row(icon('calendar', 28, '#5a626b'), '<b>Joined March 14, 2023</b>'),
    `<div style="background:#f3ecfb;border:1.5px solid #d3b9ee;border-radius:10px;padding:18px;font:600 18px/1.6 ui-monospace,Menlo,monospace;color:#5b1b9e">&lt;time datetime="2023-03-14"&gt;<br>&nbsp;&nbsp;March 14, 2023<br>&lt;/time&gt;</div>`,
    h2('About'), lines(95, 70)),
  'Trường chỉnh sửa có nhãn rõ ràng.': crop(
    h1('Edit profile'), field('Full name', 'Jane Miller'), field('Job title', 'Product lead'), field('Short bio', 'I look after billing at Acme.', 'focus'), btn('Save profile')),
  'Chỉ dựa vào avatar mà không có tên dạng chữ.': crop(
    h1('Your team'), div('height:10px'),
    `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:28px;justify-items:center">${[['A', '#006eee'], ['J', '#7427c4'], ['J', '#0f8a7e'], ['M', '#c2410c'], ['A', '#475569'], ['J', '#be185d']].map(([t, c]) => avatar(t, 120, c)).join('')}</div>`,
    div('height:6px'), problem('Which one is Jane?')),
  'Cho bấm vào số liệu mà không có dấu hiệu bấm được.': crop(
    who(), div('height:6px'), div('position:relative', card(row(stat('1.2k', 'Followers'), stat('348', 'Following'), stat('86', 'Posts'))), cursor(260, 70)),
    div('height:20px'), problem('Nothing shows that these open a list.')),
  'Tự phát media trong hồ sơ.': crop(
    who(76), `<div style="height:250px;border-radius:14px;background:linear-gradient(130deg,#1e2a3a,#4b3b78);position:relative;color:#fff">
      <div style="position:absolute;left:20px;top:18px" class="badge bad">Playing with sound</div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${icon('volume', 80, '#fff')}</div>
      <div style="position:absolute;left:20px;right:20px;bottom:20px;height:7px;border-radius:4px;background:#ffffff55"><div style="width:22%;height:100%;border-radius:4px;background:#fff"></div></div></div>`,
    tag('<video autoplay>'), problem('It started playing in my meeting.')),

  // Visual design
  'Một kiểu hình avatar thống nhất cho mọi hồ sơ.': crop(
    h1('Your team'), div('height:4px'), stack(24, person(avatar('JM', 80), 'Jane Miller', 'Product lead'), person(avatar('AT', 80, '#7427c4'), 'An Tran', 'Designer'), person(avatar('LK', 80, '#0f8a7e'), 'Leo Kim', 'Engineer'), person(avatar('SR', 80, '#c2410c'), 'Sara Ruiz', 'Researcher'))),
  'Thứ bậc rõ: avatar và tên đi đầu.': crop(
    row(avatar('JM', 140), stack(6, div('font-size:38px;font-weight:700;line-height:1.15', 'Jane Miller'), p('Product lead'))), div('height:4px'),
    small('Acme · Hanoi · Joined March 2023'), hr(), lines(92, 84, 60), div('height:8px'), lines(80, 50)),
  'Tách hành động của chủ hồ sơ và của người xem.': crop(
    badge('What Jane sees', 'blue').replace('<span', '<span style="align-self:flex-start"'), card(person(avatar('JM', 70), 'Jane Miller', 'Product lead'), btn('Edit profile', 'outline')), div('height:4px'),
    badge('What visitors see', 'blue').replace('<span', '<span style="align-self:flex-start"'), card(person(avatar('JM', 70), 'Jane Miller', 'Product lead'), row(btn('Message', 'primary', 'grow'), btn('Follow', 'outline', 'grow')))),
  'Avatar mặc định là chữ viết tắt hoặc icon trung tính.': crop(
    h1('No photo yet?'), div('height:20px'),
    div('display:flex;gap:30px;justify-content:center', center(avatar('JM', 170), h2('Initials'), small('We know the name')), center(neutralAvatar(170), h2('Neutral icon'), small('We don’t'))), div('height:6px'), btn('Add a photo', 'outline')),
  'Avatar nhỏ hơn 80px.': crop(
    div('display:flex;gap:14px;align-items:center', stack(8, avatar('JM', 32), ''), stack(0, h1('Jane Miller'), small('Product lead · Acme'))),
    div('margin-top:-8px', `<span class="tag">32px</span>`), hr(), h2('About'), lines(95, 88, 60), div('height:8px'), problem('I can’t recognize the person.')),
  'Thêm các yếu tố tranh giành sự chú ý.': crop(
    '<div style="background:linear-gradient(90deg,#f97316,#ec4899);color:#fff;border-radius:12px;padding:18px;font-weight:700;font-size:23px;text-align:center">🎉 Upgrade to Pro: 50% off!</div>',
    row(avatar('JM', 56), stack(0, '<b>Jane Miller</b>', small('Product lead'))),
    div('display:flex;gap:10px;flex-wrap:wrap', badge('🔥 Top 1%', 'warn'), badge('⭐ Superstar', 'blue'), badge('🏆 Level 42', 'ok'), badge('💎 VIP', 'bad')),
    '<div style="background:#fde047;border-radius:12px;padding:20px;font-weight:700;font-size:25px;text-align:center">Invite 5 friends, win a prize!</div>', btn('Claim your reward', 'red'), problem('Whose profile is this?')),
  'Trộn nhiều kiểu avatar.': crop(
    h1('Your team'), div('height:4px'), stack(24, person(avatar('JM', 80), 'Jane Miller', 'Product lead'), person(avatar('AT', 80, '#7427c4', '6px'), 'An Tran', 'Designer'),
      person(`<span style="width:80px;display:flex;justify-content:center"><span class="avatar" style="width:58px;height:58px;border-radius:4px;transform:rotate(45deg);background:#0f8a7e"><span style="transform:rotate(-45deg);font-size:23px">LK</span></span></span>`, 'Leo Kim', 'Engineer'),
      person('<span style="font-size:68px;line-height:80px;width:80px;text-align:center">🦊</span>', 'Sara Ruiz', 'Researcher'))),

  // Mobile & touch
  'Header mobile xếp dọc avatar, tên và giới thiệu.': phone(
    center(div('height:6px'), avatar('JM', 136), h1('Jane Miller'), small('Product lead · Acme'), p('I look after billing and care about clear words.')), hr(), h2('Projects'), lines(90, 60)),
  'Hành động chính dùng nút full-width.': phone(
    center(avatar('JM', 116), h1('Jane Miller'), small('Product lead · Acme')), div('height:4px'), btn('Message'), btn('Follow', 'outline'), div('height:4px'), h2('About'), lines(95, 70)),
  'Mọi control tối thiểu 44×44px.': phone(
    center(avatar('JM', 116), h1('Jane Miller'), small('Product lead · Acme')), div('height:8px'),
    div('display:flex;justify-content:space-between', target('mail'), target('share'), target('star'), target('more')), center(div('align-self:center', '<span class="tag">44 × 44px</span>')), hr(), lines(95, 70)),
  'Số liệu gọn, vừa màn hình.': phone(
    center(avatar('JM', 116), h1('Jane Miller'), small('Product lead · Acme')), hr(), row(stat('1.2k', 'Followers'), stat('348', 'Following'), stat('86', 'Posts')), hr(), h2('About'), lines(95, 88, 60)),
  'Để ảnh bìa đẩy thông tin chính xuống dưới màn hình đầu.': phone(
    cover(410), div('border-top:3px dashed #dc2626;padding-top:8px;color:#dc2626;font-weight:600;font-size:18px', 'End of the first screen'),
    div('opacity:.4;display:flex;gap:14px;align-items:center', avatar('JM', 64), h2('Jane Miller'))),
  'Bắt cuộn ngang để xem metadata.': phone(
    center(avatar('JM', 116), h1('Jane Miller')), div('height:4px'),
    `<div data-bleed style="display:flex;gap:10px;margin-right:-28px;overflow:hidden">${['Product lead', 'Acme Hanoi', 'Joined 2023', 'English'].map(chip).join('')}</div>`,
    '<div style="height:9px;border-radius:5px;background:#e3e8ed"><div style="width:42%;height:100%;border-radius:5px;background:#8e9ba8"></div></div>',
    div('height:6px'), problem('Which languages does Jane speak?<br>I have to swipe to find out.'), hr(), lines(95, 70)),

  // Layout & positioning
  'Độ rộng trang tập trung, 42–48rem.': browser(
    div('padding:0 60px;display:flex;flex-direction:column;gap:20px', measure('42–48rem'), row(avatar('JM', 84), stack(0, h2('Jane Miller'), small('Product lead · Acme'))), hr(), h2('About'), lines(95, 88, 60), h2('Projects'), lines(90, 70))),
  'Gom avatar, tên và hành động ở header để nhận ra nhanh.': browser(
    `<div style="border:2.5px dashed #7427c4;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:18px">${who(92)}${row(btn('Message', 'primary', 'grow'), btn('Follow', 'outline', 'grow'))}</div>`,
    tag('<header>'), h2('About'), lines(95, 88, 60)),
  'Tách section bằng khoảng cách hoặc đường kẻ để dễ lướt.': crop(
    h2('About'), lines(95, 70), div('height:6px'), hr(), div('height:6px'), h2('Projects'), lines(90, 60), div('height:6px'), hr(), div('height:6px'), h2('Activity'), lines(85, 65)),
  'Đặt nút sửa xa nội dung nó thay đổi.': browser(
    between(h2('Jane Miller'), btn('Edit', 'outline', 'sm')),
    '<svg style="position:absolute;left:0;top:0;width:100%;height:100%" viewBox="0 0 612 554" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="9 8"><path d="M540 84C540 270 450 381 312 381"/></svg>',
    lines(60, 50), div('height:150px'), h2('Bio'), p('I look after billing at Acme.'), push(), problem('What does that button edit?')),
  'Dùng nhiều cột làm đứt mạch đọc từ trên xuống.': browser(
    who(72), div('display:flex;gap:14px', col('1', 'About'), col('4?', 'Skills'), col('2?', 'Work')), div('display:flex;gap:14px', col('3?', 'Links'), col('6?', 'Posts'), col('5?', 'Teams')), problem('Where do I read next?')),
}
