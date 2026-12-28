import { code, crop, cursor, div, h1, h2, icon, keys, problem, row, speech, tag } from '../kit.mjs'
import { box, gap, ORDERS, st, table } from '../data.mjs'

const iconBtn = (name, label, cls = '') => `<span class="${cls}" title="${label}" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:1.5px solid #8a94a0;border-radius:9px;flex:none;background:#fff">${icon(name, 24, '#0b0c0e')}</span>`
const ell = (t) => `<span style="display:block;overflow:hidden;text-overflow:ellipsis">${t}</span>`
const sortHead = (t, name) => `<span style="display:inline-flex;align-items:center;gap:6px">${t}${name ? icon(name, 16, '#0b0c0e') : ''}</span>`
const money = ['$1,240.00', '$96.00', '$75.50', '$130.00']
const names = ['Acme', 'Globex', 'Initech', 'Hooli']
const roles = ['Owner', 'Editor', 'Viewer', 'Editor']

export default {
  // Hàng và ô
  'Giữ chiều cao hàng nhất quán.': crop(h1('Members'),
    row(table(['Customer', 'Role', 'Total'], names.map((n, i) => [n, roles[i], money[i]]), { cols: '1fr 1fr 1.1fr', right: [2], h: 56, style: 'flex:1;min-width:0' }),
      div('display:flex;flex-direction:column;width:76px;flex:none', ...[0, 1, 2, 3, 4].map(() => div('height:56px;display:flex;align-items:center', tag('56px').replace('class="tag"', 'class="tag" style="align-self:center"'))))),
    gap(2), tag('Every row is the same height')),

  'Hiện đầy đủ giá trị trong tooltip khi chữ bị cắt.': crop(h1('Customers'),
    div('position:relative', table(['Customer', 'Status', 'Total'], [['Globex', st('Due'), '$96.00'], ['Initech', st('Paid'), '$75.50'], [ell('Acme Corporation International Holdings'), st('Paid'), '$1,240.00']], { cols: '1.7fr .8fr 1fr', right: [2] }),
      cursor(230, 178),
      `<div style="position:absolute;z-index:6;left:10px;top:222px;background:#0b0c0e;color:#fff;border-radius:8px;padding:9px 14px;font-size:17px;font-weight:500;white-space:nowrap">Acme Corporation International Holdings</div>`),
    gap(70), tag('Cut text? Hover shows the full value')),

  'Trộn kích thước ô trong cùng một hàng hoặc cột.': crop(h1('Members'),
    table(['Customer', 'Role', 'Total'], [['Acme', 'Owner', '$1,240.00'], ['<b>Globex</b><br><span class="small">Globex Inc. · Berlin</span>', 'Editor', '<span style="font-size:28px;font-weight:700">$96.00</span>'], ['Initech', 'Viewer', '$75.50'], ['Hooli', 'Editor', '$130.00']],
      { cols: '1.3fr 1fr 1.1fr', right: [2], h: 52, rowStyle: (i) => ['', 'height:96px;', 'height:36px;font-size:13px;', 'height:68px;'][i] }),
    gap(2), problem('Rows jump around. I lose my place.')),

  // Dữ liệu
  'Đưa vào dữ liệu người dùng không cần.': crop(h1('Customers'),
    table(['Customer', 'ID', 'Created', 'Updated', 'Ref', 'Hash', 'Total'], [['Acme', 'c_91f3', 'Apr 16', 'Apr 17', 'R-0042', '9fa3e1', '$1,240'], ['Globex', 'c_77b0', 'Apr 15', 'Apr 15', 'R-0041', '41cc09', '$96'], ['Initech', 'c_2e58', 'Apr 14', 'Apr 16', 'R-0039', 'b7d2f4', '$76'], ['Hooli', 'c_08ad', 'Apr 11', 'Apr 12', 'R-0035', '03e9aa', '$130']],
      { cols: '1.2fr 1fr .9fr 1fr 1fr 1fr 1fr', size: 14, gapX: 8, pad: 12, right: [6] }),
    gap(2), problem('So many columns. Where is what I need?')),

  'Cắt thông tin quan trọng như tên hoặc số tiền.': crop(h1('Orders'),
    table(['Customer', 'Status', 'Total'], [['Acme Cor…', st('Paid'), '$1,24…'], ['Globex In…', st('Due'), '$9…'], ['Initech L…', st('Paid'), '$7…'], ['Umbrella…', st('Late'), '$2,31…']], { cols: '1.3fr .8fr 1fr', right: [2] }),
    gap(2), problem('Which customer? How much do I owe?')),

  // Accessibility
  'Dùng markup table thật với ô header và caption hoặc tên truy cập được.': crop(h2('Orders'),
    table(['Customer', 'Date', 'Status', 'Total'], ORDERS.slice(0, 2).map((r) => [r[0], r[1], st(r[2]), r[3]]), { cols: '1.1fr 1.25fr .8fr 1.1fr', right: [3], size: 16 }),
    code('<table>', '  <caption>Orders</caption>', '  <th scope="col">Customer</th>'),
    speech('Orders, table, 4 columns, 2 rows')),

  'Thông báo trạng thái sắp xếp trên header sắp xếp được.': crop(h2('Orders'),
    table(['Customer', sortHead('Date', 'up'), 'Status', 'Total'], ORDERS.slice().reverse().slice(0, 3).map((r) => [r[0], r[1], st(r[2]), r[3]]), { cols: '1.1fr 1.25fr .8fr 1.1fr', right: [3], size: 16 }),
    code('<th aria-sort="ascending">', '  Date', '</th>'),
    speech('Date, column header, sorted ascending')),

  'Checkbox có nhãn như “Select [row name]”; thông báo số hàng đã chọn.': crop(h2('Orders'),
    table([box(false), 'Customer', 'Total'], [[box(false), 'Acme', '$1,240.00'], [box(true), 'Globex', '$96.00'], [box(false), 'Initech', '$75.50']], { cols: '44px 1fr 1fr', right: [2], size: 16, rowStyle: (i) => (i === 1 ? 'background:#e8f2ff;' : '') }),
    code('<input type="checkbox"', '       aria-label="Select Globex">'),
    div('display:flex;flex-direction:column;gap:10px', speech('Select Globex, checkbox, checked'), speech('1 row selected'))),

  'Hành động hàng tới được bằng bàn phím; icon button có tên truy cập được.': crop(h2('Orders'),
    table(['Customer', 'Total', 'Actions'], [['Acme', '$1,240.00', div('display:flex;gap:14px;justify-content:flex-end', iconBtn('pencil', 'Edit Acme'), iconBtn('trash', 'Delete Acme'))], ['Globex', '$96.00', div('display:flex;gap:14px;justify-content:flex-end', iconBtn('pencil', 'Edit Globex', 'ring'), iconBtn('trash', 'Delete Globex'))], ['Initech', '$75.50', div('display:flex;gap:14px;justify-content:flex-end', iconBtn('pencil', 'Edit Initech'), iconBtn('trash', 'Delete Initech'))]],
      { cols: '1fr 1fr 1.1fr', right: [2], size: 16, pad: 9 }),
    keys('Tab', '-Move to the row action'),
    speech('Edit Globex, button')),

  'Chỉ dựa vào màu để thể hiện trạng thái hàng.': crop(h1('Invoices'),
    table(['Customer', 'Total'], [['Acme', '$1,240.00'], ['Globex', '$96.00'], ['Umbrella', '$2,310.00'], ['Hooli', '$130.00']], { cols: '1fr 1fr', right: [1], rowStyle: (i) => `background:${['#e9f7e2', '#fff1d6', '#fde8e8', '#e9f7e2'][i]};` }),
    gap(2), problem('Why are some rows red? I can’t tell.')),
}
