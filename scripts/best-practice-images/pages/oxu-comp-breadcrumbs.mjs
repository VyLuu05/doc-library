import { code, crop, div, h1, lines, measure, problem, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { web } from '../nav.mjs'

const SEP = '<span style="color:#5a626b;font-weight:400">/</span>'
const crumb = (t) => `<span style="color:#006eee;font-weight:500;white-space:nowrap">${t}</span>`
const here = (t) => `<span style="color:#0b0c0e;font-weight:600;white-space:nowrap">${t}</span>`
/** Breadcrumb trail: every item but the last is a link. */
const trail = (items, { last = true, style = '' } = {}) =>
  div(`display:flex;align-items:center;gap:12px;font-size:19px;${style}`,
    ...items.flatMap((t, i) => {
      const end = i === items.length - 1
      return [end && last ? here(t) : crumb(t), ...(end ? [] : [SEP])]
    }))
const page = [h1('Invoice 1042'), lines(94, 78)]

export default {
  // Link
  'Gắn link cho mỗi mục breadcrumb tới trang của nó, trừ trang hiện tại.': crop(trail(['Home', 'Projects', 'Acme website', 'Invoice 1042']), ...page, gap(4), tag('Blue = link. Last item = current page, no link')),
  'Dùng breadcrumbs cho cấu trúc phân cấp nhiều hơn hai cấp.': crop(trail(['Home', 'Projects', 'Acme', 'Invoices', 'Invoice 1042']), ...page, gap(4), tag('5 levels deep: the trail shows the way back')),
  'Dùng breadcrumbs cho điều hướng phẳng, chỉ một cấp.': crop(trail(['Home']), h1('Settings'), lines(94, 78), gap(4), problem('One level only. This trail tells me nothing.')),

  // Position
  'Thay điều hướng chính bằng breadcrumbs. Đặt breadcrumbs bên dưới làm điều hướng phụ.': web('', trail(['Home', 'Projects', 'Acme website']), h1('Acme website'), lines(94, 78), gap(8), problem('No main menu. How do I reach Billing or Team?')),
  'Dùng nhãn dài đẩy breadcrumbs vượt độ rộng tối đa 844 px.': crop(measure('Max 844 px', '300px'), gap(4), trail(['Home', 'Projects', 'Acme spring launch plan']), gap(4), problem('The trail runs past the limit. It is hard to read.')),

  // Accessibility
  'Bọc breadcrumbs trong phần tử `nav` có nhãn “Breadcrumb”.': crop(trail(['Home', 'Projects', 'Invoice 1042']), gap(2), code('<nav aria-label="Breadcrumb">'), speech('Breadcrumb, navigation')),
  'Đánh dấu trang hiện tại bằng `aria-current="page"`.': crop(trail(['Home', 'Projects', 'Invoice 1042']), gap(2), code('<li aria-current="page">'), speech('Invoice 1042, current page')),
  'Ẩn dấu phân cách khỏi trình đọc màn hình.': crop(trail(['Home', 'Projects', 'Invoice 1042']), gap(2), code('<span aria-hidden="true">/</span>'), speech('Home, link. Projects, link. Invoice 1042')),
}
