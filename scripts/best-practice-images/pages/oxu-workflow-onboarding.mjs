import { between, browser, btn, center, crop, div, field, h1, h2, icon, lines, p, problem, row, small, tag } from '../kit.mjs'
import { layer, mini, minis, outline, siteBar, web } from '../nav.mjs'
import { gap, select } from '../data.mjs'
import { popup, pv } from '../surface.mjs'
import { backNext, segs, steps } from '../flow.mjs'

const logo = '<b style="font-size:24px;font-weight:700">OXU</b>'
const mb = (style, t, kind) => layer(`bottom:16px;height:36px;border-radius:7px;padding:0 12px;font-size:15px;font-weight:600;display:flex;align-items:center;${kind ? 'background:#006eee;color:#fff' : 'border:1.5px solid #cdd3d9;background:#fff'};${style}`, t)
const mp = (t) => layer('left:18px;right:18px;top:18px', `<b style="font-size:18px">${t}</b>`, '<div style="height:12px"></div>', ...[1, 2].map(() => '<div style="height:34px;border:1.5px solid #cdd3d9;border-radius:7px;margin-bottom:12px"></div>'))
const rings = outline('left:9px;bottom:7px;width:74px;height:54px') + outline('right:9px;bottom:7px;width:110px;height:54px')

export default {
  // Content
  'Hiện tiến độ (ví dụ "Step 2 of 4").': crop(div('position:relative;display:flex;flex-direction:column;gap:12px', '<b>Step 2 of 4</b>', segs(4, 2), outline('inset:-12px -14px')), gap(4), h1('Set up your team'), field('Team name', 'Sales'), backNext()),
  'Giải thích vì sao hỏi mỗi câu.': crop(small('Step 2 of 4'), h1('How big is your team?'), select('10 to 50 people', 'height:56px;font-size:20px;'), div('position:relative;display:flex;gap:12px;align-items:center;padding:2px 0', icon('info', 26, '#006eee'), '<span>We use this to suggest the right plan.</span>', outline('inset:-9px -12px')), gap(2), backNext()),
  'Hỏi thông tin không dùng tới.': crop(small('Step 2 of 4'), h1('About you'), field('Date of birth', ''), field('Home address', ''), field('Fax number', ''), problem('I want to send an invoice.<br>Why do you need my birthday?')),
  'Bắt xem product tour dài.': web(siteBar('Reports', 'Team', 'Billing'), h1('Reports'), lines(96, 90, 94, 62, 92, 86), layer('inset:-62px 0 0;background:rgba(15,23,32,.45)'), layer('left:150px;top:6px;z-index:3', pv({ w: 330 }, small('Tip 3 of 18'), '<b>This is the Team menu</b>', small('You can open it to see your team.'), row(btn('Next', 'primary', 'sm'), '<span style="color:#a3abb3">Skip</span>'))), layer('left:0;right:0;top:290px;z-index:3;display:flex;justify-content:center', div('background:#fff;border-radius:10px;padding:11px 18px', problem('15 more tips, and I can’t skip them.')))),

  // Behavior
  'Cho Skip các bước tuỳ chọn.': crop(small('Step 3 of 4 · Optional'), h1('Invite your team'), field('Email', 'tom@acme.com'), field('Email', ''), div('display:flex;justify-content:space-between;align-items:center', btn('Back', 'outline'), div('display:flex;gap:16px', div('position:relative', btn('Skip for now', 'outline'), outline('inset:-8px')), btn('Send')))),
  'Nhớ tiến độ qua các phiên.': crop(h1('Welcome back, Jane'), p('You stopped at step 3. Your answers are still here.'), steps(['You', 'Company', 'Team', 'Plan'], 2), gap(2), btn('Continue from step 3'), tag('Saved after every step')),
  'Chặn truy cập sản phẩm cho đến khi onboarding xong.': popup({ behind: h1('Reports') + lines(92, 84, 96, 60, 88, 94, 70), trouble: 'I just want to look around first.' }, small('Step 2 of 9'), h2('Finish setup to open OXU'), field('Company name', ''), field('Tax number', ''), btn('Continue')),

  // Layout & positioning
  'Layout toàn trang, tập trung cho các bước thiết lập.': browser(between(logo, small('Step 2 of 4')), segs(4, 2), gap(8), center(h1('Name your team'), p('You can change this later.')), div('width:400px;align-self:center;display:flex;flex-direction:column;gap:18px', field('Team name', 'Sales'), backNext()), center(tag('No menu, no ads, one question').replace('class="tag"', 'class="tag" style="align-self:center"'))),
  'Nút Back và Continue ở vị trí nhất quán.': crop(h1('Set up OXU'), minis(mini('Step 1', { h: 290 }, mp('About you'), mb('left:18px', 'Back'), mb('right:18px', 'Continue', 1), rings), mini('Step 2', { h: 290 }, mp('Your company'), mb('left:18px', 'Back'), mb('right:18px', 'Continue', 1), rings)), tag('Same place on every step')),
  'Chỉ hiện onboarding trong các popover nhỏ.': web(siteBar('Reports', 'Team', 'Billing'), h1('Reports'), lines(96, 90, 94, 62, 92, 86, 95), layer('right:16px;top:10px;z-index:3', pv({ w: 236, at: 190, style: 'padding:12px 14px;gap:8px;font-size:15px;' }, '<b>Set up your team</b>', ...['Team name', 'Country', 'Tax number'].map((t) => `<div style="height:28px;border:1.5px solid #cdd3d9;border-radius:6px;padding:2px 9px;font-size:14px;color:#66717d">${t}</div>`), '<span style="font-size:14px;color:#0058c2;font-weight:600">Next</span>')), gap(24), problem('All my setup in this tiny box?<br>I closed it, and now I can’t find it.')),
}
