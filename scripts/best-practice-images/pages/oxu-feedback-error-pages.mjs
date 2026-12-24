import { btn, center, div, h1, link, problem, small, tag, browser } from '../kit.mjs'
import { outline, siteBar, web } from '../nav.mjs'
import { gap } from '../data.mjs'
import { empty } from '../feedback.mjs'

const bar = siteBar('Reports', 'Team', 'Billing')
const lost = (title, text, action, code_ = '') => center(empty('search', title, text, action), code_ && small(code_))
const trace = (...t) => div('background:#f1f3f6;border-radius:10px;padding:16px;font:500 17px/1.6 ui-monospace,Menlo,monospace;color:#33393f;white-space:pre', t.join('\n'))
const home = btn('Go to dashboard', 'primary', 'sm')

export default {
  // Content
  'Dùng ngôn ngữ đơn giản, mã lỗi chỉ là chữ phụ.': web(bar, gap(24), empty('search', 'We can’t find this page', 'It may have a new address, or it was deleted.', home), center(div('position:relative;padding:0 4px', small('Error 404'), outline('inset:-6px -10px'))), center(tag('Small, for the support team').replace('class="tag"', 'class="tag" style="align-self:center"'))),
  'Đưa ra ít nhất một bước tiếp theo rõ ràng.': web(bar, gap(24), empty('lock', 'You can’t open this report', 'Tom Baker owns it. Ask Tom to share it with you.'), div('position:relative;align-self:center;display:flex;gap:12px', btn('Request access', 'primary', 'sm'), btn('Go back', 'outline', 'sm'), outline('inset:-9px')), gap(2), center(small('Error 403'))),
  'Đổ lỗi cho người dùng.': web(bar, gap(24), empty('warning', 'You typed the wrong address', 'Be more careful next time.', home, { color: '#b91c1c', bg: '#fdecec' }), gap(10), problem('I pressed a link in your email!')),
  'Hiện stack trace.': web('', h1('500 Internal Server Error'), trace('TypeError: Cannot read properties of null', '  at getReport (/srv/app/report.js:42:18)', '  at handle (/srv/app/router.js:118:7)', '  at next (/srv/app/server.js:9:3)', '  at query (/srv/app/db.js:77:21)'), gap(8), problem('I can’t read this. What do I do now?')),

  // Layout & positioning
  'Giữ header và điều hướng khi có thể.': web(bar, div('position:relative;height:0', outline('left:-24px;right:-24px;top:-82px;height:58px')), gap(20), lost('We can’t find this page', 'It may have a new address, or it was deleted.', home, 'Error 404'), center(tag('The menu still works').replace('class="tag"', 'class="tag" style="align-self:center"'))),
  'Căn giữa thông báo, kèm một hành động chính.': web(bar, gap(24), empty('clock', 'OXU is having a problem', 'Your work is saved. Try again in a few minutes.', btn('Try again', 'primary', 'sm')), center(link('See the status page')), gap(2), center(small('Error 500'))),
  'Để người dùng vào ngõ cụt, không có link nào.': browser(gap(130), center(h1('404'), small('Not found')), gap(24), problem('Now what? There is nothing to press.')),
}
