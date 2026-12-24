import { badge, between, btn, crop, div, field, h1, h2, menu, p, problem, search, small, tag } from '../kit.mjs'
import { outline, siteBar, web } from '../nav.mjs'
import { gap, select, table, timeline } from '../data.mjs'
import { actions, no, popup, yes } from '../surface.mjs'
import { choice, person, state } from '../flow.mjs'

const PEOPLE = [['Jane Miller', 'Admin', 'Active'], ['Tom Baker', 'Editor', 'Active'], ['Anna Lee', 'Viewer', 'Pending'], ['Kim Tran', 'Editor', 'Expired']]
const st = (t) => state(t).replace('class="badge', 'style="font-size:15px;padding:2px 10px" class="badge')
const team = (rows = PEOPLE, opts) => table(['Name', 'Role', 'Status'], rows.map(([n, r, s]) => [`<b>${n}</b>`, r, st(s)]), { cols: '1.4fr 1fr 1fr', size: 18, ...opts })

export default {
  // Content
  'Mô tả mỗi vai trò làm được gì.': crop(h1('Choose a role'), choice('Admin', 'Invites people, changes roles, pays bills.'), choice('Editor', 'Creates and changes reports.', true), choice('Viewer', 'Reads reports. Can’t change anything.')),
  'Hiện trạng thái Pending / Active / Expired.': crop(h1('Team'), div('position:relative', team(), outline('right:-8px;top:46px;width:164px;height:210px'))),
  'Dùng tên vai trò mà không có mô tả.': crop(h1('Choose a role'), ...['Super admin', 'Manager', 'Maintainer', 'Contributor', 'Member'].map((t, i) => choice(t, '', i === 3)), problem('Which one can send an invoice?')),

  // Security
  'Xác nhận khi hạ vai trò hoặc gỡ thành viên.': popup({ behind: h1('Team') + team() }, h2('Remove Tom Baker?'), p('Tom will lose access to 12 reports today. The reports stay with your team.'), actions(no('Keep Tom'), yes('Remove Tom', 'red'))),
  'Ghi thay đổi vào audit trail.': crop(h1('Team history'), timeline([['users', '#006eee', '<b>Jane Miller</b> made Tom Baker an Editor', 'Apr 16, 2027, 9:42 AM'], ['mail', '#006eee', '<b>Jane Miller</b> invited Anna Lee', 'Apr 15, 2027, 2:05 PM'], ['trash', '#667080', '<b>Jane Miller</b> removed Joe Park', 'Apr 12, 2027, 4:10 PM']]), tag('Who, what and when. No one can edit it')),
  'Cho người không phải admin đổi vai trò.': crop(between(h1('Team'), badge('You are a Viewer')), person('JM', 'Jane Miller', 'jane@acme.com', '<b style="font-size:18px">Admin</b>', '#006eee'), person('AL', 'Anna Lee (you)', 'anna@acme.com', '<b style="font-size:18px;color:#006eee">Change role</b>'), div('width:220px;align-self:flex-end;margin-top:4px', menu('>Admin', 'Editor', '*Viewer')), problem('A viewer can make themself an admin.')),

  // Layout & positioning
  'Dùng data table cho danh sách thành viên, có tìm kiếm và bộ lọc.': web(siteBar('Reports', 'Team'), between(h1('Team'), btn('Invite', 'primary', 'sm')), div('display:flex;gap:12px;align-items:center', div('flex:1', search('Find a person', { ghost: true })), select('All roles', 'height:56px;width:150px;')), team([...PEOPLE, ['Mia Fox', 'Viewer', 'Active']])),
  'Mở form mời trong dialog.': popup({ behind: h1('Team') + team() }, h2('Invite to your team'), field('Email', 'anna@acme.com'), div('display:flex;flex-direction:column;gap:8px', '<b style="font-size:18px">Role</b>', select('Viewer: reads reports', 'height:56px;')), actions(no('Not now'), yes('Send invite'))),
  'Giấu lời mời đang chờ ở một trang khác.': crop(h1('Team'), team(PEOPLE.slice(0, 2)), small('2 people'), gap(6), div('border:2.5px dashed #a3abb3;border-radius:12px;padding:16px 18px', small('Settings › Email › Advanced › Sent invites'), div('display:flex;justify-content:space-between;align-items:center;margin-top:8px', '<b>Anna Lee</b>', st('Pending'))), problem('I invited Anna. Where did it go?')),
}
