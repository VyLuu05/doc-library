import { badge, between, btn, center, code, crop, div, h1, h2, icon, link, problem, small, speech, silence, tag } from '../kit.mjs'
import { layer, mini, outline, siteBar, web } from '../nav.mjs'
import { gap, select, table } from '../data.mjs'
import { disc, empty, mid } from '../feedback.mjs'

const make = btn('Create a report', 'primary', 'sm')
const frame = (...c) => div('border:1.5px solid #cdd3d9;border-radius:12px;padding:34px 24px;display:flex;flex-direction:column;gap:16px', ...c)
const bar = siteBar('Reports', 'Team', 'Billing')
const filters = div('display:flex;gap:10px;align-items:center', select('Status: Late', 'height:48px;width:178px;'), select('Month: April', 'height:48px;width:186px;'))
const col = (label, ...c) => mini(label, { h: 270, style: 'padding:26px 14px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center' }, ...c)
const picture = (h, extra = '') => div(`height:${h}px;border-radius:12px;background:linear-gradient(#dfeaf8 62%,#c9dcc0 62%);position:relative;overflow:hidden`, '<i style="position:absolute;right:60px;top:26px;width:54px;height:54px;border-radius:50%;background:#ffd66b"></i>', '<i style="position:absolute;left:60px;bottom:26%;width:120px;height:90px;background:#8a94a0;clip-path:polygon(50% 0,100% 100%,0 100%)"></i>', '<i style="position:absolute;left:150px;bottom:26%;width:180px;height:130px;background:#66717d;clip-path:polygon(50% 0,100% 100%,0 100%)"></i>', extra)

export default {
  // Content
  'Giải thích vì sao trống trong một dòng ngắn.': crop(h1('Reports'), frame(div('position:relative', empty('chart', 'No reports yet', 'Reports appear here after you create one.'), outline('left:20px;right:20px;bottom:-9px;height:44px')), mid(make))),
  'Đưa ra một hành động tiếp theo rõ ràng (Create, Import, Clear filters).': crop(h1('Reports'), frame(empty('chart', 'No reports yet', 'Reports appear here after you create one.'), div('position:relative;align-self:center', make, outline('inset:-9px'))), tag('One button, one next step')),
  'Dùng câu chữ khác nhau cho lần đầu dùng, không có kết quả và đã xong hết.': crop(h1('Three empty lists'), ...[['chart', 'No reports yet', 'Create your first report.', 'First time'], ['search', 'No reports match “tax”', 'Check the word or clear filters.', 'No results'], ['check', 'All done for today', 'You read all your reports.', 'All done']].map(([i, a, b, c]) => div('display:flex;gap:16px;align-items:center;border:1.5px solid #cdd3d9;border-radius:12px;padding:16px', disc(i, { size: 56 }), div('flex:1', `<b>${a}</b>`, small(b)), badge(c)))),
  'Hiện vùng trống không có giải thích.': crop(h1('Reports'), div('height:280px;border:1.5px solid #cdd3d9;border-radius:12px'), problem('Is it broken? Is it still loading?')),
  'Đổ lỗi cho người dùng vì chưa có dữ liệu.': crop(h1('Reports'), frame(empty('chart', 'You haven’t done anything', 'You forgot to create a report.', make)), problem('I joined 5 minutes ago!')),
  'Đưa ra nhiều hành động tranh giành nhau.': crop(h1('Reports'), frame(empty('chart', 'No reports yet', ''), div('display:grid;grid-template-columns:1fr 1fr;gap:12px', ...['Create a report', 'Import a file', 'Copy a report', 'Watch a video'].map((t) => btn(t, 'primary', 'sm')))), problem('Four blue buttons. Where do I start?')),

  // Accessibility
  'Tiêu đề empty state là heading thật.': crop(h1('Reports'), frame(empty('chart', 'No reports yet', 'Reports appear here after you create one.')), code('<h2>No reports yet</h2>'), speech('No reports yet, heading level 2')),
  'Hành động là nút hoặc link thật.': crop(h1('Reports'), frame(empty('chart', 'No reports yet', '', btn('Create a report', 'primary', 'sm ring'))), code('<button>Create a report</button>'), speech('Create a report, button')),
  'Đặt chữ quan trọng bên trong hình minh hoạ.': crop(h1('Reports'), picture(230, layer('left:0;right:0;bottom:14px;text-align:center;font-size:22px;font-weight:700', 'Press + to create your first report')), code('<img src="empty.png">'), silence('The words in the picture are not read')),
  'Chỉ dựa vào hình minh hoạ để giải thích trạng thái.': crop(h1('Reports'), picture(270), problem('Nice hills. Where are my reports?')),

  // Visual design
  'Hình minh hoạ hoặc icon đơn giản, hợp ngữ cảnh.': crop(h1('Messages'), frame(div('position:relative;align-self:center;display:flex', disc('chat', { size: 104 }), outline('inset:-9px')), empty('', 'No messages yet', 'Messages from your team appear here.', btn('Write a message', 'primary', 'sm'))), tag('Message list, message icon')),
  'Căn giữa empty state trong vùng nội dung.': web(bar, h1('Reports'), div('position:relative;height:330px;border:1.5px solid #cdd3d9;border-radius:12px;display:flex;flex-direction:column;justify-content:center', empty('chart', 'No reports yet', 'Reports appear here after you create one.', make), '<i style="position:absolute;left:50%;top:0;height:24px;border-left:2.5px dashed #7427c4"></i><i style="position:absolute;left:50%;bottom:0;height:24px;border-left:2.5px dashed #7427c4"></i>')),
  'Ảnh trang trí lớn đẩy hành động xuống dưới màn hình đầu.': web(bar, h1('Reports'), picture(270), problem('Nice picture. What do I press?'), layer('left:0;right:0;bottom:0;height:46px;border-top:2.5px dashed #a3abb3;display:flex;align-items:center;justify-content:center;gap:8px', icon('down', 20, '#5a626b'), small('“Create a report” is further down'))),
  'Dùng màu lỗi cho trạng thái trống bình thường.': crop(h1('Reports'), div('border:2px solid #d42222;background:#fdecec;border-radius:12px;padding:34px 24px;display:flex;flex-direction:column;gap:16px', empty('warning', '<span style="color:#b91c1c">No reports yet</span>', 'Reports appear here after you create one.', btn('Create a report', 'red', 'sm'), { color: '#fff', bg: '#d42222' })), problem('What did I break?')),

  // Layout & positioning
  'Hiện empty state bên trong cùng container với dữ liệu.': web(bar, h1('Reports'), div('position:relative;border:1.5px solid #cdd3d9;border-radius:12px;padding:6px 10px 26px;display:flex;flex-direction:column;gap:20px', table(['Name', 'Owner', 'Date'], [], { cols: '2fr 1fr 1fr' }), empty('chart', 'No reports yet', 'Reports appear here after you create one.', make, { size: 68 })), tag('Same box the table uses')),
  'Giữ header trang và bộ lọc luôn hiện.': web(bar, div('position:relative;display:flex;flex-direction:column;gap:14px', between(h1('Invoices'), btn('New invoice', 'primary', 'sm')), filters, outline('inset:-9px')), gap(10), empty('search', 'No late invoices in April', 'Try another month.', btn('Clear filters', 'outline', 'sm'), { size: 68 })),
  'Thay cả trang bằng empty state.': web('', gap(70), empty('chart', 'No reports yet', 'Reports appear here after you create one.', make), gap(14), problem('Where is the menu? How do I go back?')),
  'Ẩn bộ lọc khi không có kết quả.': web(bar, h1('Invoices'), gap(20), empty('search', 'No results', 'No invoice matches your filters.'), gap(14), problem('Which filters? I can’t see them,<br>so I can’t change them.')),
}
