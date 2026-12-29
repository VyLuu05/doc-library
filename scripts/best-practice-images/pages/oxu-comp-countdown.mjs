import { between, btn, card, crop, div, h1, h2, icon, p, problem, row, silence, small, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

// One countdown: four units, each a dark box with the number and a label under it.
const unit = (n, label, extra = '') => div('display:flex;flex-direction:column;align-items:center;gap:6px;flex:1', `<div style="position:relative;width:100%;height:72px;border-radius:10px;background:#0b0c0e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:700;font-variant-numeric:tabular-nums;overflow:hidden">${n}${extra}</div>`, `<span class="small">${label}</span>`)
const timer = (d = '02', h = '14', m = '35', s = '08', extra = '') => div('display:flex;gap:12px;width:100%', unit(d, 'Days'), unit(h, 'Hours'), unit(m, 'Min'), unit(s, 'Sec', extra))
const smallTimer = (d, h, m, s) => div('display:flex;gap:8px;width:100%', ...[[d, 'd'], [h, 'h'], [m, 'm'], [s, 's']].map(([n, l]) => div('flex:1;height:48px;border-radius:8px;background:#0b0c0e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700', `${n}${l}`)))
const ends = (t) => row(icon('calendar', 24, '#3f444a'), `<span class="p" style="font-weight:500">${t}</span>`)

export default {
  'Hiện thời gian còn lại của chiến dịch, ưu đãi hoặc hạn chót.': crop(h1('Summer sale'), p('20% off all plans'), card(small('Time left'), timer()), gap(2), tag('Time left until the campaign ends')),
  'Chỉ dùng khi có ngày kết thúc rõ ràng.': crop(h1('Flash offer'), card(ends('Ends 30 Sep 2026, 23:59'), timer()), gap(2), tag('A clear end date comes first')),
  'Giúp người dùng quyết định kịp lúc bằng cách cho biết chính xác khi nào ưu đãi hoặc hạn chót kết thúc.': crop(h1('Acme Pro: 30% off'), card(timer('01', '06', '20', '45'), ends('Offer ends on 30 Sep 2026, 23:59'), btn('Upgrade now'))),
  'Dùng countdown làm đồng hồ; chỉ dùng để hiện thời gian còn lại.': crop(h1('OXU dashboard'), card(between(h2('Welcome, Jane'), `<span style="display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 14px;border-radius:8px;background:#0b0c0e;color:#fff;font-size:22px;font-weight:700">${icon('clock', 22, '#fff')}09:41:27</span>`), small('Projects · 4 active')), gap(4), problem('Is something ending? It only shows the time.')),
  'Lạm dụng countdown; quá nhiều sẽ làm giảm tác dụng.': crop(h1('Deals'), ...['Plan upgrade', 'Add-on pack', 'Training seat'].map((t) => between(`<b>${t}</b>`, `<span style="width:290px">${smallTimer('01', '12', '30', '09')}</span>`)), gap(4), problem('Everything is urgent, so nothing is.')),
  'Không thông báo từng giây; cung cấp phương án chữ như “Offer ends on 30 Sep 2026, 23:59”.': crop(h1('Flash offer'), timer(), ends('Offer ends on 30 Sep 2026, 23:59'), gap(2), speech('Offer ends on 30 Sep 2026, 23:59'), silence('Seconds are not announced')),
  'Dùng animation không tạm dừng được.': crop(h1('Flash offer'), card(timer('02', '14', '35', '08', '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:700;color:#fff;opacity:.35;transform:translateY(-34px)">09</div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:700;color:#fff;opacity:.35;transform:translateY(34px)">07</div>'), small('Numbers keep sliding')), gap(4), problem('It never stops moving and I can’t pause it.')),
}
