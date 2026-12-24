import {
  avatar, between, browser, btn, center, crop, cursor, danger, div, field, h1, h2, hr, icon, lines, link, modal, p, problem, push, row, setting, small, stack, toggle,
} from '../kit.mjs'

const settings = [h1('Account settings'), lines(80, 60, 70)].join('')
const effect = (ic, color, t) => div('display:flex;gap:14px;align-items:flex-start', icon(ic, 26, color), `<span>${t}</span>`)

export default {
  // Content
  'Nêu hậu quả rõ ràng, cụ thể.': crop(
    h1('Delete your account?'),
    '<b>Deleted for good</b>', effect('x', '#dc2626', '24 projects and 318 files'), effect('x', '#dc2626', 'Your comments and profile'), hr(),
    '<b>What we keep</b>', effect('check', '#217403', 'Invoices, for 7 years by law'), hr(),
    effect('calendar', '#006eee', 'You have <b>30 days</b> to restore your account.')),
  'Dùng CTA phá huỷ: Delete account.': modal(settings,
    h2('Delete your account?'), p('This removes 24 projects and 318 files.'), field('Type DELETE to confirm', 'DELETE', 'focus'),
    row(btn('Cancel', 'outline', 'grow'), btn('Delete account', 'red', 'grow'))),
  'Viết câu chữ khiến người dùng thấy có lỗi.': modal(settings,
    center(h2('You’re really leaving us?')), center(p('After all we’ve done for you? Your teammates will be so disappointed.')),
    btn('OK, I’ll stay'), center(div('font-size:17px;color:#8a94a0;text-decoration:underline', 'No, abandon my team'))),
  'Dùng CTA mơ hồ như OK.': modal(settings,
    h2('Are you sure?'), p('Do you want to cancel your account?'), row(btn('Cancel', 'outline', 'grow'), btn('OK', 'primary', 'grow')),
    problem('Does “Cancel” delete it or keep it?')),

  // Visual design
  'Dùng style nút phá huỷ.': crop(
    h1('Delete account'), p('We’ll remove your files after 30 days.'), div('height:6px'),
    btn('Delete account', 'red'), btn('Keep my account', 'outline'), div('height:10px'),
    div('display:flex;gap:12px;align-items:center', '<span style="width:26px;height:26px;border-radius:6px;background:#dc2626"></span>', small('Red is only used for deleting things.'))),
  'Đặt chức năng xoá trong danger zone riêng.': crop(
    h2('Security'), setting('Password', 'Changed 3 months ago', link('Edit')), setting('Two-factor authentication', 'On', link('Edit')), div('height:8px'),
    danger(div('color:#b91c1c;display:flex;gap:12px;align-items:center', icon('warning', 26), h2('Danger zone')), between(stack(0, '<b>Delete account</b>', small('Removes all your files.')), btn('Delete', 'redline', 'sm')))),
  'Style nút xoá giống hành động chính.': crop(
    h1('Your account'), field('Email', 'jane@acme.com'), div('position:relative', btn('Delete account'), cursor(380, 34)), div('height:22px'),
    problem('It looks like the button to continue.')),

  // Layout & positioning
  'Đặt chức năng xoá ở cuối trang settings.': browser(
    `<div style="position:absolute;right:8px;bottom:14px;width:9px;height:110px;border-radius:5px;background:#8e9ba8"></div>`,
    h2('Notifications'), setting('Weekly summary', '', toggle(true)), h2('Privacy'), setting('Public profile', '', toggle(false)), push(),
    danger(between(stack(0, '<b>Delete account</b>', small('Removes all your files.')), btn('Delete account', 'redline', 'sm')))),
  'Đặt Delete cạnh các hành động hay dùng.': crop(
    row(avatar('JM', 76), stack(0, h2('Jane Miller'), small('jane@acme.com'))), div('height:4px'),
    div('position:relative;display:flex;gap:10px', btn('Edit', 'outline', 'sm'), btn('Share', 'outline', 'sm'), btn('Delete', 'outline', 'sm'), btn('Export', 'outline', 'sm'), cursor(232, 26)),
    div('height:12px'), hr(), lines(90, 75), problem('I meant to press Share.')),
}
