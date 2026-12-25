import { btn, crop, div, field, h1, h2, keys, lines, p, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { segs } from '../flow.mjs'
import { layer } from '../nav.mjs'
import { num } from '../data.mjs'
import { actions, no, popup, yes } from '../surface.mjs'

const badgeAt = (style, n) => layer(style, num(n))
const page = h1('API keys') + lines(92, 84, 96, 60, 88, 94, 70)
const stackCard = (style, title) => layer(`${style};background:#fff;border-radius:16px;padding:20px 24px;box-shadow:0 8px 24px rgba(0,0,0,.3)`, h2(title))

export default {
  // Content
  'Giữ nội dung ngắn, tập trung vào một việc.': popup({ note: 'One question, two answers', behind: page }, h2('Delete this key?'), p('Apps that use “Acme key” will stop working.'), actions(no('Cancel'), yes('Delete key', 'red'))),
  'Đặt tên button theo hành động, không dùng Yes / No.': popup({ note: 'The button says what happens', behind: page }, h2('Publish this page?'), p('Everyone at Acme will be able to see it.'), actions(no('Cancel'), yes('Publish page'))),
  'Dùng Discard changes / Keep editing khi đóng sẽ làm mất dữ liệu đã nhập.': popup({ note: 'Leaving would lose the edits', behind: page }, h2('Discard your changes?'), p('You edited 3 fields. They will be lost.'), actions(no('Keep editing'), yes('Discard changes', 'red'))),

  // When to use
  'Mở modal khi tải trang hoặc khi người dùng chưa thao tác.': popup({ trouble: 'I just got here. Let me look first.', note: 'Page loaded 1 second ago', behind: h1('Welcome, Jane') + lines(92, 84, 96, 60) }, h2('Join our newsletter'), p('Get product news at jane@acme.com.'), actions(no('No thanks'), yes('Subscribe'))),
  'Chồng các modal lên nhau.': popup({ trouble: 'Three modals. Which one do I answer?', width: 430, style: 'margin-top:40px;z-index:0;background:transparent;box-shadow:none', behind: lines(92, 84, 96, 60) },
    layer('inset:0;background:#fff;border-radius:16px;box-shadow:0 16px 40px rgba(0,0,0,.25);z-index:-1'),
    stackCard('left:-54px;top:-94px;width:400px;height:180px;z-index:-3', 'Rename key'),
    stackCard('left:-27px;top:-47px;width:415px;height:180px;z-index:-2', 'Delete key?'),
    h2('Are you sure?'), p('This cannot be undone.'), actions(no('Cancel'), yes('Confirm', 'red'))),
  'Dùng modal cho form dài hoặc luồng nhiều bước.': popup({ trouble: 'This is a whole page, not a quick question.', width: 520, behind: h1('Workspaces') },
    h2('Set up your workspace'), small('Step 2 of 5'), segs(5, 2), field('Workspace name', 'Acme'), field('Billing email', 'jane@acme.com'), actions(no('Back'), yes('Next'))),

  // Accessibility
  'Dùng role dialog với tên truy cập được (tiêu đề) và mô tả (phần thân).': popup({ note: 'role="dialog"', behind: page, extra: speech('Delete this key, dialog. Apps will stop working.') },
    div('display:flex;align-items:center;justify-content:space-between;gap:12px', h2('Delete this key?'), tag('aria-labelledby')),
    p('Apps that use “Acme key” will stop working.'), tag('aria-describedby'), actions(no('Cancel'), yes('Delete key', 'red'))),
  'Giữ focus bàn phím bên trong modal khi đang mở.': popup({ note: 'Tab: 1, 2, 3, then 1 again', behind: page }, h2('Rename key'), field('Key name', 'Acme key'), actions(no('Cancel'), yes('Rename')), badgeAt('left:12px;top:128px', 1), badgeAt('right:152px;bottom:58px', 2), badgeAt('right:14px;bottom:58px', 3)),
  'Esc đóng modal; focus trở về trigger.': crop(h1('API keys'), lines(92, 84, 60), div('padding:6px;display:flex', btn('Delete key', 'outline', 'sm ring')), small('Esc closed the modal. Focus is back here.'), keys('Esc', '-Closes the modal'), speech('Delete key, button')),
  'Với xác nhận phá huỷ, đặt focus ban đầu vào Cancel.': popup({ note: 'Focus starts on Cancel, the safe choice', behind: page, style: 'gap:22px' }, h2('Delete this key?'), p('Apps that use “Acme key” will stop working.'), div('display:flex;justify-content:flex-end;gap:20px;padding:6px', btn('Cancel', 'outline', 'sm ring'), yes('Delete key', 'red'))),
}
