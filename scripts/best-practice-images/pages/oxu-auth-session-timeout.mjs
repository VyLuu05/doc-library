import {
  alert, avatar, between, browser, btn, center, crop, div, field, h1, h2, hr, icon, lines, link, modal, p, problem, row, silence, small, speech, stack, tag,
} from '../kit.mjs'

const report = [h1('Q3 report'), lines(95, 88, 92, 60), div('height:14px'), lines(90, 94, 70), div('height:14px'), lines(86, 92, 50)].join('')
const time = (t, size = 62) => div(`font-size:${size}px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums`, t)
const ring = (t) => `<div style="position:relative;width:220px;height:220px;display:flex;align-items:center;justify-content:center;font-size:54px;font-weight:700"><svg style="position:absolute;inset:0" viewBox="0 0 100 100" fill="none" stroke-width="7"><circle cx="50" cy="50" r="45" stroke="#e3e8ed"/><circle cx="50" cy="50" r="45" stroke="#006eee" stroke-dasharray="190 283" stroke-linecap="round" transform="rotate(-90 50 50)"/></svg>${t}</div>`
const menuItem = (ic, t, on) => div(`display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:8px;font-weight:600;font-size:19px;${on ? 'background:#e8f2ff;color:#0058c2' : ''}`, icon(ic, 23), t)
const level = (n, t, last) => div(`margin-left:${n * 38}px;display:flex;gap:12px;align-items:center;font-weight:600;${last ? 'color:#5a626b' : ''}`, icon('chevron', 20, '#8a94a0'), t)

export default {
  // Content
  'Giải thích vì sao người dùng bị đăng xuất.': crop(
    h1('Sign in to OXU'), alert('info', 'You were signed out after 30 minutes of inactivity. Your draft is saved.'),
    field('Email address', 'jane@acme.com'), field('Password', '••••••••••••'), btn('Sign in')),
  'Hiện thời gian còn lại trong cảnh báo.': modal(report,
    h2('Are you still there?'), p('For your security, we’ll sign you out in'), center(time('1:48')),
    row(btn('Sign out', 'outline', 'grow'), btn('Stay signed in', 'primary', 'grow'))),
  'Đăng xuất người dùng mà không cảnh báo khi có thể mất dữ liệu.': crop(
    h1('Sign in to OXU'), field('Email address', ''), field('Password', ''), btn('Sign in'),
    div('height:6px'), problem('I was halfway through a report.<br>Where did it go?')),

  // Accessibility
  'Cho người dùng đủ thời gian phản hồi (WCAG 2.2.1).': crop(
    tag('WCAG 2.2.1 · Timing adjustable'), h1('Need more time?'), p('Your session ends in <b>2 minutes</b>. You can extend it as often as you need.'),
    btn('Add 30 minutes'), btn('Sign out now', 'outline'), hr(),
    div('display:flex;gap:12px;align-items:center', icon('check', 24, '#217403'), small('At least 20 seconds to respond'))),
  'Chuyển focus vào dialog cảnh báo và đọc thông báo.': crop(
    tag('role="alertdialog"'),
    div('border:1.5px solid #dbe0e5;border-radius:16px;padding:26px;display:flex;flex-direction:column;gap:20px;box-shadow:0 10px 28px rgba(0,0,0,.12)', h2('Are you still there?'), p('Your session ends in 2 minutes.'), btn('Stay signed in', 'primary', 'ring'), btn('Sign out', 'outline')),
    speech('Are you still there? Your session ends in 2 minutes.')),
  'Chỉ có đồng hồ đếm ngược bằng hình ảnh.': crop(
    h1('Session ending'), center(div('height:4px'), ring('1:48')), div('height:4px'), silence('Nothing is announced'), problem('Screen reader users never know.')),

  // Layout & positioning
  'Dùng modal dialog cho cảnh báo hết phiên.': modal(report,
    h2('Your session is about to end'), p('Stay signed in to keep working.'), btn('Stay signed in'), btn('Sign out', 'outline')),
  'Đặt Sign out trong avatar menu.': browser(
    between(h2('Dashboard'), `<span class="ring" style="border-radius:50%;display:flex">${avatar('JM', 50)}</span>`),
    `<div style="position:absolute;right:36px;top:98px;width:300px;background:#fff;border:1.5px solid #dbe0e5;border-radius:14px;padding:12px;box-shadow:0 12px 30px rgba(0,0,0,.16);z-index:2">${div('padding:8px 14px 12px', '<b>Jane Miller</b>', small('jane@acme.com'))}<hr>${div('padding-top:8px', menuItem('user', 'Profile'), menuItem('gear', 'Settings'), menuItem('out', 'Sign out', true))}</div>`,
    div('height:20px'), lines(36, 30, 34), div('height:26px'), lines(36, 28, 33), div('height:26px'), lines(95, 88, 92, 70)),
  'Giấu Sign out sâu trong settings.': crop(
    h1('Settings'), stack(20, level(0, 'Account'), level(1, 'Advanced'), level(2, 'Security'), level(3, 'Sessions'), level(4, `<span style="color:#5a626b;font-size:18px;text-decoration:underline">Sign out</span>`)),
    div('height:16px'), problem('Five clicks just to sign out.')),
}
