import { card, center, code, crop, div, h1, icon, keys, problem, progress, small, speech, tag } from '../kit.mjs'
import { layer, mini, minis, outline, spinner } from '../nav.mjs'
import { gap } from '../data.mjs'
import { ai, bars, dots, fill, mark, prompt, room, step, stop, tiny, tinyBox, tinyYou, you } from '../ai.mjs'

const Q = you('Compare April and May sales')
const busy = (t, right = '') => div('display:flex;gap:12px;align-items:center;font-size:18px;font-weight:500;color:#33393f', spinner(24), `<span style="flex:1">${t}</span>`, right)
const P = (o = {}) => prompt('', { right: stop, ...o })

export default {
  // Content
  'Mô tả AI đang làm gì (Searching, Reading files, Writing).': room(Q, ai('', div('position:relative;display:flex;flex-direction:column;gap:13px;margin-top:10px', step('done', 'Searching your files'), step('now', 'Reading April report'), step('next', 'Writing the answer'), outline('inset:-9px -12px'))), P()),
  'Với việc lâu, hiện thời gian đã trôi qua thay vì ước tính giả.': room(Q, ai('', busy('Reading 24 files', `<span style="position:relative"><b>1 min 12 s</b>${outline('inset:-7px -10px')}</span>`)), tag('Time so far. Not a guess'), P()),
  'Có Stop khi đang tạo nội dung lâu.': room(Q, ai('April sales were $42,000. May sales were', busy('Writing')), prompt('', { right: `<span style="position:relative;display:inline-flex;align-items:center;gap:10px"><b style="font-size:17px">Stop</b>${stop}${outline('inset:-7px -9px')}</span>` })),
  'Hứa một thời điểm xong cố định.': room(Q, ai('', card('<b>Done in 5 seconds</b>', progress(98), small('You asked 4 minutes ago'))), problem('It said 5 seconds, 4 minutes ago.'), P()),
  'Hiện spinner không có ngữ cảnh cho việc lâu.': room(Q, gap(20), center(spinner(64), small('3 minutes later')), gap(8), problem('Is it working? Is it stuck?'), prompt()),

  // Accessibility
  'Thông báo khi trạng thái thay đổi, không đọc từng khung hình animation.': room(Q, ai('', busy('Writing the answer')), tag('aria-live="polite"'), speech('Writing the answer'), speech('Answer ready'), P()),
  'Tôn trọng tuỳ chọn giảm chuyển động (reduced motion).': crop(h1('Two settings'), minis(mini('Normal', { h: 210 }, layer('inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px', dots, '<b style="font-size:17px">Writing</b>', small('Dots move'))), mini('Less motion', { h: 210 }, layer('inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px', icon('clock', 30, '#4a525a'), '<b style="font-size:17px">Writing</b>', small('Nothing moves')))), code('@media (prefers-reduced-motion: reduce)')),
  'Lặp đi lặp lại thông báo trong lúc tải.': room(Q, ai('', busy('Loading')), speech('Loading'), speech('Loading'), speech('Loading'), problem('Stop! I heard you the first time.'), P()),
  'Bỏ nút Stop khỏi thứ tự Tab.': room(Q, ai('', busy('Writing')), code('<button tabindex="-1">Stop</button>'), keys('Tab', '-Jumps over Stop'), problem('I can’t reach Stop with my keyboard.'), P()),

  // Visual design
  'Dùng skeleton hoặc chỉ báo đang gõ trước token đầu tiên.': room(Q, ai('', dots + bars(94, 88, 60)), tag('Shows at once, before the first word'), P()),
  'Hiện tiến độ từng bước khi gọi công cụ và truy xuất.': room(Q, ai('', card(step('done', 'Searched orders', '214 found'), step('done', 'Read April report', '12 pages'), step('now', 'Reading May report', 'Page 3 of 9'), step('next', 'Compare the months'))), P()),
  'Animation quá nhiều cho token hoặc chip trạng thái.': room(Q, div('position:relative;height:220px', ...[['Reading', 10, 10, -12, '#fde3e3'], ['Writing', 190, 0, 9, '#e6f6df'], ['Thinking', 330, 50, -7, '#fff0cc'], ['Searching', 60, 90, 11, '#e0eeff'], ['Sorting', 250, 118, -10, '#efe3fb'], ['Checking', 20, 164, 6, '#fff0cc'], ['Adding', 370, 160, 13, '#fde3e3']].map(([t, l, y, r, c]) => layer(`left:${l}px;top:${y}px;transform:rotate(${r}deg);background:${c};border-radius:22px;padding:9px 18px;font-weight:700`, t))), problem('They all blink and jump. I feel dizzy.'), P()),
  'Dùng nhiều kiểu loading khác nhau cho cùng một việc.': crop(h1('Three waits, same job'), ...[['Monday', spinner(34)], ['Tuesday', `<span style="width:150px">${progress(40)}</span>`], ['Wednesday', dots]].map(([d, x]) => div('display:flex;justify-content:space-between;align-items:center;border:1.5px solid #cdd3d9;border-radius:12px;padding:16px 18px', div('', `<b>${d}</b>`, small('AI writes an answer')), x)), problem('Why is it different every time?')),

  // Layout & positioning
  'Hiện loading đúng chỗ câu trả lời sẽ xuất hiện.': crop(minis(mini('Waiting', { h: 330 }, tiny(tinyYou(), mark(28), bars(90, 80, 56)), outlineBox(), tinyBox('bottom:12px')), mini('Answer', { h: 330 }, tiny(tinyYou(), mark(28), '<span style="font-size:16px;line-height:23px">May was better. Sales grew by $6,000.</span>'), outlineBox(), tinyBox('bottom:12px'))), tag('Same place, so nothing jumps')),
  'Ô nhập prompt vẫn dùng được khi đang tải.': room(Q, ai('', busy('Reading May report')), tag('You can write the next question now'), prompt('And what about June', { focus: true, right: stop })),
  'Chặn cả màn hình trong lúc tạo nội dung.': crop(Q, ai('April sales were $42,000.', bars(90, 70)), fill, prompt(), layer('inset:0;z-index:4;box-shadow:300px 0 0 rgba(15,23,32,.62);background:rgba(15,23,32,.62);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;color:#fff', spinner(72, 'rgba(255,255,255,.3)', '#fff'), '<b style="font-size:24px">Please wait</b>', div('background:#fff;border-radius:10px;padding:11px 18px', problem('I can’t even read the old answers.')))),
  'Làm layout xê dịch khi token đầu tiên tới.': crop(minis(mini('Waiting', { h: 330 }, tiny(tinyYou(), layer('left:0;right:0;top:150px;text-align:center', spinner(40))), tinyBox('bottom:12px')), mini('First word', { h: 330 }, tiny('<i style="height:92px"></i>', tinyYou(), mark(28), '<b style="font-size:16px">May</b>'), tinyBox('bottom:12px'))), problem('The page jumped and I lost my place.')),
}
function outlineBox() { return outline('left:7px;right:7px;top:47px;height:118px') }
