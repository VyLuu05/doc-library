import { code, crop, div, icon, keys, problem, row, speech, tag } from '../kit.mjs'
import { mini, minis, outline } from '../nav.mjs'

const gap = (h) => div(`height:${h}px;flex:none`)

/** One bar item. Flags in front: * current page, ! keyboard focus, v chevron. "icon|Label". */
const item = (spec, { label = true, size = 17, pad = 10, wrap = false } = {}) => {
  const [, flags, rest] = spec.match(/^([*!v]*)(.*)$/)
  const [ic, text] = rest.split('|')
  const on = flags.includes('*')
  const color = on ? '#0058c2' : '#3f444a'
  const style = [
    'flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;border-radius:10px',
    `padding:${pad}px 2px ${on ? pad - 3 : pad}px`,
    on ? 'background:#e8f2ff;color:#0058c2;font-weight:600;border-bottom:3px solid #0058c2' : 'color:#3f444a;font-weight:500',
    flags.includes('!') ? 'outline:3px solid #006eee;outline-offset:1px' : '',
  ].join(';')
  const name = `<span style="font-size:${size}px;line-height:1.2;${wrap ? '' : 'white-space:nowrap;'}display:inline-flex;align-items:center;gap:3px">${text}${flags.includes('v') ? icon('down', 16, color) : ''}</span>`
  return `<div style="${style}">${icon(ic, 26, on ? '#0058c2' : '#4a525a')}${label ? name : ''}</div>`
}
const bar = (items, opts = {}, style = '') =>
  div(`display:flex;gap:8px;padding:8px;border:1.5px solid #dbe0e5;border-radius:14px;background:#fff;align-items:flex-start;${style}`, ...items.map((s) => item(s, opts)))

const MAIN = ['home|Home', 'file|Orders', 'card|Invoices', 'help|Support']
const label = (t) => `<span style="display:block;width:100%;text-align:center">${tag(t).replace('class="tag"', 'class="tag" style="align-self:center"')}</span>`
const miniBar = (...names) => div('display:flex;justify-content:space-around;padding:12px 4px;border-bottom:1.5px solid #e3e6ea;font-size:15px;font-weight:600', ...names.map((n) => `<span>${n}</span>`))

export default {
  // Content
  'Bắt đầu từ template của design system, rồi điều chỉnh link và nội dung cho từng portal hoặc sản phẩm.': crop(
    tag('Design system template'),
    bar(['home|Link 1', 'file|Link 2', 'card|Link 3', 'help|Link 4']),
    div('align-self:center;transform:rotate(90deg)', icon('arrow', 30, '#7427c4')),
    tag('Acme portal: same bar, own links'),
    bar(MAIN),
  ),
  'Đánh dấu mục mở submenu bằng chevron.': crop(
    bar(['home|Home', 'vbox|Products', 'vusers|Solutions', 'card|Pricing'], {}),
    gap(4),
    tag('Chevron = opens a submenu'),
  ),
  'Dùng nhãn điều hướng dài quá hai dòng.': crop(
    bar(['home|Everything about your Acme account and the latest news', 'file|All of your open orders, drafts and returns together', 'card|Invoices, payments, refunds and tax documents'], { wrap: true, size: 16 }),
    gap(6),
    problem('Each label is a paragraph. I can’t scan this.'),
  ),
  'Bỏ nhãn khỏi các mục điều hướng.': crop(
    bar(['home|Home', 'file|Orders', 'card|Invoices', 'help|Support'], { label: false, pad: 14 }),
    gap(6),
    problem('Which icon is Orders? I have to guess.'),
  ),

  // Number of items
  'Dùng quá năm mục trong navigation bar.': crop(
    tag('8 items'),
    bar(['home|Home', 'file|Orders', 'card|Billing', 'chart|Reports', 'users|Team', 'box|Stock', 'help|Help', 'gear|Setup'], { size: 13, pad: 8 }),
    gap(6),
    problem('Too many choices. I can’t find mine.'),
  ),
  'Dùng navigation bar cho ít hơn ba trang đích; hãy dùng Tabs.': crop(
    tag('2 destinations'),
    bar(['home|Overview', 'clock|Activity'], {}),
    gap(6),
    problem('Only two places. This bar is too much.'),
  ),
  'Thay đổi tập mục của kênh giữa các trang.': crop(
    minis(
      mini('Orders page', { w: 250, h: 190 }, miniBar('Home', 'Orders', 'Billing', 'Help')),
      mini('Invoices page', { w: 250, h: 190 }, miniBar('Home', 'Reports', 'Team', 'Admin')),
    ),
    gap(6),
    problem('Where did Orders go? The bar keeps changing.'),
  ),

  // Accessibility
  'Bọc trong phần tử `nav` có nhãn.': crop(
    div('position:relative', bar(MAIN, { size: 17 }), outline('inset:-7px')),
    gap(2),
    tag('nav landmark'),
    code('<nav aria-label="Main">'),
    speech('Main, navigation landmark'),
  ),
  'Đánh dấu mục hiện tại bằng `aria-current="page"`.': crop(
    bar(['home|Home', '*file|Orders', 'card|Invoices', 'help|Support']),
    gap(2),
    code('<a href="/orders" aria-current="page">'),
    speech('Orders, current page, link'),
  ),
  'Submenu phải mở và đóng được bằng bàn phím và thông báo trạng thái mở rộng.': crop(
    bar(['home|Home', '!vbox|Products', 'users|Solutions', 'card|Pricing']),
    div('margin-left:150px;width:230px;border:1.5px solid #dbe0e5;border-radius:11px;padding:6px 14px;font-size:18px;line-height:34px;color:#3f444a;box-shadow:0 10px 26px rgba(0,0,0,.12)', '<div>Sales</div>', '<div>Finance</div>'),
    code('<button aria-expanded="true">'),
    speech('Products, button, expanded'),
    keys('Enter', '-Open', 'Esc', '-Close'),
  ),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': crop(
    bar(['home|Home', '!file|Orders', 'card|Invoices', 'help|Support']),
    gap(6),
    keys('Tab', '-Go to the next item'),
    keys('Enter', '-or', 'Space', '-Open it'),
  ),
}
