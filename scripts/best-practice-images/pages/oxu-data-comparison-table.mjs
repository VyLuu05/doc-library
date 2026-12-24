import { badge, between, btn, code, crop, div, h1, icon, problem, row, small, speech, tag, toggle } from '../kit.mjs'
import { app, layer, note, outline, phoneBar, scrollbar, tagAt, web, siteBar } from '../nav.mjs'
import { gap, select, table } from '../data.mjs'

const yes = icon('check', 24, '#217403'), no = '<span style="color:#5a626b">–</span>'
const ROWS = [['Price', '$0', '$12', '$30'], ['Members', '3', '25', '100'], ['Storage', '5 GB', '100 GB', '500 GB'], ['Guests', no, yes, yes], ['Audit log', no, no, yes], ['Support', 'Email', 'Email', 'Phone']]
const PLANS = ['', 'Free', 'Team', 'Business']
const plans = (rows = ROWS, opts = {}, head = PLANS) => table(head, rows.map(([a, ...r]) => [`<b>${a}</b>`, ...r]), { cols: `1.2fr repeat(${head.length - 1},1fr)`, mid: head.map((_, i) => i).slice(1), pad: 12, ...opts })
const cta = (t = 'Choose', kind = 'outline') => btn(t, kind, 'sm').replace('class="btn', 'style="height:38px;font-size:16px;padding:0 12px;display:inline-flex" class="btn')
const title = h1('Compare plans')
const col = (i, style, ...c) => layer(`left:${32.4 + (i - 1) * 22.6}%;width:21.5%;${style}`, ...c)
const section = (t, open) => div('display:flex;justify-content:space-between;align-items:center;font-weight:600;background:#f1f4f7;border-radius:8px;padding:12px 14px', t, `<span style="display:inline-flex;${open ? 'transform:rotate(180deg)' : ''}">${icon('down', 20)}</span>`)

export default {
  // Content
  'Tiêu chí quan trọng nhất đặt lên đầu.': crop(title, div('position:relative', plans(), outline('left:-6px;right:-6px;top:47px;height:98px')), tag('Price and members come first')),
  'Đơn vị nhất quán, ký hiệu ✓ / – có chữ thay thế.': crop(title, plans(ROWS.slice(1, 5)), tag('Storage is always in GB'), row(yes, note('Included'), '<span style="width:12px"></span>', no, note('Not included')), speech('Audit log, Team, not included')),
  'Đánh dấu rõ lựa chọn được khuyến nghị.': crop(title, gap(18), div('position:relative', col(2, 'top:-34px;bottom:-10px;border:3px solid #006eee;border-radius:12px;background:#e8f2ff', '<span class="badge" style="position:absolute;left:50%;top:-17px;transform:translateX(-50%);background:#006eee;color:#fff;font-size:15px">Best for most</span>'), div('position:relative', plans(ROWS, { rowStyle: () => 'background:none;' })))),
  'So sánh hơn 4–5 lựa chọn cùng lúc.': crop(title, plans([['Price', '$0', '$5', '$9', '$12', '$19', '$30', '$49', '$99'], ['Members', '1', '3', '5', '25', '40', '99', '250', '999'], ['Storage', '1', '5', '10', '100', '200', '500', '1k', '5k'], ['Guests', '–', '–', '✓', '✓', '✓', '✓', '✓', '✓'], ['Audit log', '–', '–', '–', '–', '✓', '✓', '✓', '✓'], ['Support', '–', '–', '✓', '✓', '✓', '✓', '✓', '✓']], { size: 13, gapX: 4, cols: '1.5fr repeat(8,1fr)' }, ['', 'Free', 'Solo', 'Duo', 'Team', 'Plus', 'Pro', 'Max', 'Ultra']), gap(4), problem('Eight plans. I can’t compare them all.')),
  'Dùng biệt ngữ mà không có tooltip hoặc chú thích.': crop(title, plans([['SCIM 2.0', no, yes, yes], ['RBAC', no, yes, yes], ['BYOK', no, no, yes], ['DLP', no, no, yes], ['SOC 2 T2', no, no, yes]]), problem('I don’t know what any of these mean.')),
  'Giấu giới hạn quan trọng trong chữ nhỏ.': crop(title, plans([['Price', '$0', '$12', '$30'], ['Emails', '100', 'Unlimited*', 'Unlimited*'], ['Storage', '5 GB', '100 GB', '500 GB']]), '<div style="font-size:11px;color:#8a94a0">*Up to 500 emails a month. After that, each email costs $0.20.</div>', gap(10), problem('So “Unlimited” means 500?')),

  // Accessibility
  'Dùng bảng semantic có tiêu đề hàng và cột.': crop(title, plans(ROWS.slice(0, 3)), code('<th scope="col">Team</th>', '<th scope="row">Storage</th>'), speech('Storage, Team, 100 GB')),
  'Icon có chữ thay thế (Included / Not included).': crop(title, plans(ROWS.slice(3, 5)), gap(4), row(yes, note('aria-label="Included"')), row(no, note('aria-label="Not included"')), speech('Guests, Team, included')),
  'Chỉ dựa vào màu hoặc icon.': crop(title, plans(['Guests', 'Audit log', 'Backups', 'Phone support'].map((t, i) => [t, ...[0, 1, 2].map((k) => `<span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${['#dc2626', '#217403', '#e0a100'][(i + k * 2) % 3]}"></span>`)])), problem('What do red, green and yellow mean?')),
  'Dựng bảng bằng div.': crop(title, plans(ROWS.slice(0, 3)), code('<div class="row">', '  <div>Storage</div><div>100 GB</div>', '</div>'), speech('100 GB'), problem('100 GB of what, in which plan?')),

  // Visual design
  'Giữ hàng tiêu đề cố định khi cuộn.': web(siteBar('Product', 'Pricing'), gap(28), plans(ROWS.slice(1).concat([['Backups', no, yes, yes], ['API', no, yes, yes]]), { headless: true }), layer('left:0;right:0;top:0;background:#fff;z-index:3;padding:12px 34px 0;box-shadow:0 5px 12px rgba(0,0,0,.1)', table(PLANS, [], { cols: '1.2fr repeat(3,1fr)', mid: [1, 2, 3], size: 19 })), scrollbar(38), tagAt('left:44px;top:18px', 'Stays on top')),
  'Làm nổi điểm khác nhau giữa các lựa chọn.': crop(title, between(small('Highlight differences'), toggle(true)), plans([['Members', '3', '25', '100'], ['Storage', '5 GB', '100 GB', '500 GB'], ['Mobile app', yes, yes, yes], ['Guests', no, yes, yes], ['Export', yes, yes, yes], ['Audit log', no, no, yes]], { rowStyle: (i) => ([0, 1, 3, 5].includes(i) ? 'background:#fff4cc;font-weight:600;' : 'color:#5a626b;') })),
  'Dùng hàng xen màu (zebra) để dễ lướt.': crop(title, plans(ROWS, { zebra: true, line: false, pad: 15 })),
  'Để mọi hàng trông quan trọng như nhau.': crop(title, plans(['Price', 'Emoji', 'Dark mode', 'Members', 'Themes', 'Storage', 'Stickers', 'Shortcuts', 'Audit log'].map((t, i) => [t, ...(ROWS.find((r) => r[0] === t)?.slice(1) ?? [yes, yes, yes])]), { size: 16, pad: 7 }), problem('Which rows should I care about?')),
  'Dùng màu làm nổi có tương phản thấp.': crop(title, div('position:relative', plans(ROWS.slice(0, 5).map((r) => r.map((c, i) => (i === 2 ? `<span style="color:#ffe58a;font-weight:600">${c}</span>` : c)))).replace('>Team<', '><span style="color:#ffe58a">Team</span><')), row(note('1.3:1 contrast'), small('Yellow on white')), problem('The best plan is the hardest to read.')),

  // Mobile & touch
  'Trên mobile, cho người dùng chọn 2 lựa chọn để so sánh.': app(phoneBar(), h1('Compare'), div('display:grid;grid-template-columns:1fr 1fr;gap:12px', select('Team'), select('Business')), plans([['Price', '$12', '$30'], ['Members', '25', '100'], ['Storage', '100 GB', '500 GB'], ['Guests', yes, yes], ['Audit log', no, yes]], { gapX: 6 }, ['', 'Team', 'Business'])),
  'Giữ cột đầu cố định khi cuộn ngang.': app(phoneBar(), h1('Compare'), div('position:relative;height:326px;margin:0 -24px;overflow:hidden', layer('left:66px;width:440px;top:0', table(['Free', 'Team', 'Business', 'Ultra'], ROWS.map((r) => [...r.slice(1), r[3]]), { mid: [0, 1, 2, 3], h: 46 })), layer('left:0;top:0;width:150px;background:#fff;box-shadow:7px 0 12px rgba(0,0,0,.13);padding-left:14px', table(['&nbsp;'], ROWS.map((r) => [`<b>${r[0]}</b>`]), { h: 46 }))), tag('First column stays put')),
  'Ép nguyên bảng desktop lên mobile.': app(phoneBar(), h1('Compare'), plans(ROWS.map((r) => [...r, r[3], r[2]]), { size: 9, pad: 4, gapX: 2 }, ['', 'Free', 'Team', 'Business', 'Ultra', 'Custom']).replaceAll('width="24" height="24"', 'width="11" height="11"'), gap(16), problem('I have to zoom in on every cell.')),

  // Layout & positioning
  'Đặt CTA ở đầu và cuối mỗi cột.': crop(title, plans([['', cta(), cta('Choose', 'primary'), cta()], ...ROWS.slice(0, 5), ['', cta(), cta('Choose', 'primary'), cta()]], { pad: 11, gapX: 8 })),
  'Gom tiêu chí thành các section có thể thu gọn.': crop(title, table(PLANS, [], { cols: '1.2fr repeat(3,1fr)', mid: [1, 2, 3] }), section('Basics', true), div('margin-top:-14px', plans(ROWS.slice(0, 3), { headless: true })), section('Security'), section('Support')),
  'Tách CTA khỏi lựa chọn mà nó thuộc về.': crop(title, plans(ROWS.slice(0, 4)), gap(22), div('display:flex;flex-direction:column;gap:12px;align-items:flex-end', btn('Choose', 'primary', 'sm').replace('align-self', 'x'), ''), div('display:flex;gap:12px', btn('Choose', 'outline', 'sm'), btn('Choose', 'outline', 'sm')), problem('Which plan does each button buy?')),
}
