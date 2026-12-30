import { alert, btn, code, crop, div, h1, icon, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { outline } from '../nav.mjs'

const dot = (on) => `<span style="width:26px;height:26px;border-radius:50%;flex:none;border:2px solid ${on ? '#006eee' : '#66717d'};background:${on ? 'radial-gradient(circle,#006eee 0 6px,#fff 7px)' : '#fff'}"></span>`
/** One answer row. `h` = row height, `ring` = keyboard focus. */
const opt = (t, { on = false, h = 52, ring = false } = {}) =>
  `<div ${ring ? 'class="ring" ' : ''}style="display:flex;align-items:center;gap:14px;min-height:${h}px;border:${on ? '2px solid #006eee;background:#f3f8ff' : '1.5px solid #cdd3d9'};border-radius:10px;padding:0 16px;font-size:20px;${on ? 'font-weight:600;' : ''}">${dot(on)}<span>${t}</span></div>`
const list = (gapPx, ...c) => div(`display:flex;flex-direction:column;gap:${gapPx}px`, ...c)
const q = (t, extra = '') => `<b style="font-size:22px;line-height:1.3;display:block">${t}${extra}</b>`
const req = '<span style="font-weight:500;color:#3f444a;font-size:18px"> (required)</span>'
const sv = (...c) => div('border:1.5px solid #dbe0e5;border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:14px', ...c)
/** Rating scale 1-5 with end labels. */
const scale = (on = -1) => div('display:flex;flex-direction:column;gap:8px', div('display:flex;gap:10px', ...[1, 2, 3, 4, 5].map((n, i) => `<span style="flex:1;height:52px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:20px;${i === on ? 'background:#006eee;color:#fff' : 'border:1.5px solid #8a94a0'}">${n}</span>`)), div('display:flex;justify-content:space-between;font-size:17px;color:#3f444a', '<span>Very hard</span>', '<span>Very easy</span>'))

export default {
  // Vị trí
  'Dùng survey khi cần phản hồi trực tiếp từ người dùng.': crop(h1('Report exported'), sv(q('Was the export what you expected?'), list(10, opt('Yes, exactly', { on: true }), opt('Partly'), opt('No')), btn('Send answer', 'primary', 'sm')), gap(4), tag('Ask the user directly')),
  'Đặt survey ở cuối một việc, cho đánh giá và cho việc đánh giá trải nghiệm.': crop(alert('ok', 'Invoice 1042 was sent to Acme.'), sv(q('How easy was it to send this invoice?'), scale(3), btn('Send answer', 'primary', 'sm')), gap(4), tag('Shown after the task is done')),

  // Nội dung
  'Giữ câu hỏi ngắn gọn để giảm mệt mỏi cho người dùng.': crop(h1('Quick question'), sv(q('How easy was checkout?'), scale(), btn('Send answer', 'primary', 'sm')), gap(4), tag('One short question, one line')),
  'Dùng cách diễn đạt trung lập để nhận câu trả lời trung thực.': crop(h1('Your feedback'), sv(q('How would you rate the new dashboard?'), list(10, opt('Very poor'), opt('Poor'), opt('Good'), opt('Very good'))), gap(4), tag('Neutral question, balanced answers')),

  // Thiết kế
  'Giữ khoảng cách rõ ràng giữa các câu hỏi và lựa chọn để dễ đọc và tránh chạm nhầm.': crop(sv(q('How often do you use OXU?'), list(16, opt('Daily', { h: 56 }), opt('Weekly', { h: 56 }), opt('Monthly', { h: 56 }))), gap(4), tag('Options 56px tall, 16px apart')),

  // Accessibility
  'Nhóm các lựa chọn của mỗi câu hỏi trong `fieldset` có `legend`.': crop(div('position:relative', sv(q('How often do you use OXU?'), list(10, opt('Daily'), opt('Weekly', { on: true }), opt('Monthly'))), outline('inset:-10px')), gap(6), code('<fieldset>', '<legend>How often do you use OXU?</legend>'), speech('How often do you use OXU? Weekly, radio button, 2 of 3')),
  'Đánh dấu câu hỏi bắt buộc bằng chữ.': crop(sv(q('How often do you use OXU?', req), list(10, opt('Daily'), opt('Weekly'))), sv(q('Anything else we should know?', '<span style="font-weight:500;color:#3f444a;font-size:18px"> (optional)</span>'), `<div class="input" style="height:52px;color:#5a626b;border-color:#8a94a0">Type here</div>`), gap(2), tag('Words, not just an asterisk')),
  'Liên kết thông báo lỗi với câu hỏi tương ứng.': crop(sv(q('How easy was checkout?', req), list(10, opt('Easy'), opt('Hard')), `<div class="error">${icon('warning', 22)}<span>Select an answer to continue.</span></div>`), gap(2), code('<fieldset aria-describedby="err">'), speech('How easy was checkout? Required. Select an answer to continue.')),
}
