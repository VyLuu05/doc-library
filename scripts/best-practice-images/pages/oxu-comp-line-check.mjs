import { badge, btn, card, code, crop, div, field, h2, icon, problem, row, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { note } from '../nav.mjs'

const ADDRESS = '12 Main St, Springfield'
const sm = (t, kind = 'primary', style = '') => btn(t, kind, 'sm').replace('class="btn', `style="${style}" class="btn`)

/** Address field + Check button, as the standard component draws it. */
const search = (value = ADDRESS) => div('display:flex;gap:12px;align-items:flex-end', div('flex:1;min-width:0', field('Address', value).replace('class="input ', 'style="border-color:#7d8791" class="input ')), sm('Check', 'primary', 'height:56px;align-self:flex-end'))

/** Result rows: speed and availability as text, with an icon beside it. */
const result = ({ extra = '' } = {}) => div('display:flex;flex-direction:column;gap:10px;font-size:19px',
  div('display:flex;justify-content:space-between', '<span>Download</span>', '<b>500 Mbps</b>'),
  div('display:flex;justify-content:space-between', '<span>Upload</span>', '<b>50 Mbps</b>'),
  div('display:flex;justify-content:space-between;align-items:center', '<span>5G</span>', badge('Available', 'ok')),
  extra)

/** Whole component, small enough to sit two across. */
const mini = (title) => div('flex:1;min-width:0;border:1.5px solid #dbe0e5;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px',
  `<b style="font-size:19px">${title}</b>`,
  div('border:1.5px solid #7d8791;border-radius:9px;height:44px;display:flex;align-items:center;padding:0 12px;font-size:17px;white-space:nowrap', '12 Main St'),
  btn('Check', 'primary', 'sm'))

export default {
  // Consistency
  'Dùng component nhất quán trên mọi portal, và dùng đúng phiên bản cho từng viewport.': crop(
    h2('Check your line'),
    row(div('flex:1;min-width:0;display:flex;flex-direction:column;gap:10px', mini('Line check'), note('OXU portal')), div('flex:1;min-width:0;display:flex;flex-direction:column;gap:10px', mini('Line check'), note('Partner portal'))),
    gap(4), tag('Same component, desktop version for desktop')),

  'Đổi style hoặc hành vi của component.': crop(
    h2('Check your line'),
    div('border:3px dashed #d97706;border-radius:28px;padding:20px;display:flex;flex-direction:column;gap:14px;background:#fff7e6',
      div('border:2px solid #d97706;border-radius:24px;height:56px;display:flex;align-items:center;padding:0 20px;font-size:20px;font-style:italic', ADDRESS),
      btn('GO!', 'red', 'sm').replace('class="btn', 'style="border-radius:99px;background:#d97706;align-self:flex-start" class="btn'),
      small('Checks while you type')),
    gap(4), problem('This looks different from the check on the other page. Is it the same tool?')),

  // Content
  'Thêm chữ hoặc xuống dòng thủ công vào nội dung của component.': crop(
    h2('Check your line'),
    card(div('font-size:20px;line-height:1.4', 'Your speed here is<br>500 Mbps down<br>and 50<br>Mbps up. Upgrade<br>now for the best<br>deal ever!!!'), sm('See plans')),
    gap(4), problem('The text breaks in odd places and I can’t read it as one sentence.')),

  // Accessibility
  'Liên kết trường địa chỉ với nhãn.': crop(
    h2('Check your line'),
    field('Address', ADDRESS, 'focus'),
    code('<label for="address">Address</label>', '<input id="address">'),
    speech('Address, edit text'),
    tag('Label linked to the input')),

  'Thông báo kết quả cho trình đọc màn hình khi kiểm tra xong.': crop(
    h2('Check your line'),
    search(),
    div('position:relative;display:flex;flex-direction:column;gap:12px', card(result()), tag('role="status"')),
    speech('Check complete. Download 500 Mbps, 5G available.')),

  'Hiện tốc độ và tình trạng khả dụng bằng chữ, không chỉ bằng icon hoặc màu.': crop(
    h2('Result'),
    card(
      div('display:flex;align-items:center;gap:12px;font-size:21px', icon('arrow', 26, '#1d6803').replace('<svg', '<svg style="transform:rotate(90deg)"'), '<span>Download</span>', '<b style="margin-left:auto">500 Mbps</b>'),
      div('display:flex;align-items:center;gap:12px;font-size:21px', icon('up', 26, '#1d6803'), '<span>Upload</span>', '<b style="margin-left:auto">50 Mbps</b>'),
      div('display:flex;align-items:center;gap:12px;font-size:21px', icon('check', 26, '#1d6803'), '<span>5G</span>', badge('Available', 'ok').replace('class="badge', 'style="margin-left:auto;font-size:19px" class="badge'))),
    tag('Values and status are written out')),
}
