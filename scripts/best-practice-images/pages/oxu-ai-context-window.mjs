import { badge, between, btn, card, center, crop, div, h1, h2, icon, p, problem, small, speech, tag, code } from '../kit.mjs'
import { outline } from '../nav.mjs'
import { gap } from '../data.mjs'
import { notice } from '../feedback.mjs'
import { ai, file, files, meter, prompt, ring, room, top, you, show } from '../ai.mjs'

const Q = you('What did we decide about Acme?')
const A = ai('You agreed to send 40 chairs in May.')
const wide = (label, pct, kind, words) => div('display:flex;flex-direction:column;gap:9px', between(`<b>${label}</b>`, badge(words, { ok: 'grey', warn: 'warn', bad: 'bad' }[kind])), meter(pct, kind, 12))
const line = (ic, color, t, d) => div('display:flex;gap:14px;align-items:flex-start', icon(ic, 27, color), div('', `<b>${t}</b>`, small(d)))

export default {
  // Content
  'Hiện đã dùng bao nhiêu context (ví dụ "64% used").': room(Q, A, tag('How full the memory of this chat is'), prompt('', { mid: show(ring(64)) })),
  'Giải thích phần nào sẽ được giữ, tóm tắt hoặc bỏ khi chạm giới hạn.': crop(h1('This chat is almost full'), p('When it is full, OXU AI will:'), card(line('check', '#217403', 'Keep', 'Your last 20 messages and pinned files'), line('file', '#006eee', 'Make shorter', 'Older messages, as a short summary'), line('trash', '#b91c1c', 'Remove', 'Pictures from the first day')), btn('OK, continue')),
  'Có hành động: bắt đầu chat mới, gỡ file, hoặc tóm tắt.': room(Q, A, notice('warn', 'This chat is 92% full', 'Make space to keep going.'), div('position:relative;display:flex;gap:10px;align-self:flex-start', btn('New chat', 'outline', 'sm'), btn('Remove files', 'outline', 'sm'), btn('Make it shorter', 'outline', 'sm'), outline('inset:-9px')), prompt()),
  'Âm thầm bỏ tin nhắn hoặc file cũ.': room(files(file('Acme contract.pdf', '', false)), you('What does the contract say?'), ai('I don’t see a contract in this chat.'), problem('I added it this morning!<br>No one told me it was removed.'), prompt()),
  'Hiện số token thô mà không có tóm tắt bằng lời.': room(Q, A, problem('Is 128,411 a lot?<br>Can I still write more?'), prompt('', { mid: '<span style="font:600 16px ui-monospace,Menlo,monospace;color:#4a525a">ctx=128411/200000</span>' })),

  // Thresholds
  'Style trung tính dưới 75%, cảnh báo từ 75–90%, lỗi khi chạm giới hạn.': crop(h1('Chat memory'), gap(2), wide('40% used', 40, 'ok', 'Fine'), gap(4), wide('82% used', 82, 'warn', 'Almost full'), gap(4), wide('100% used', 100, 'bad', 'Full'), gap(4), tag('Grey under 75%, yellow from 75%, red when full')),
  'Cảnh báo trước khi bị cắt.': room(Q, A, notice('warn', 'About 5 messages left', 'Older messages will then be made shorter.', { action: 'New chat' }), prompt('', { mid: ring(88, 'warn') })),
  'Cảnh báo quá sớm gây hoang mang.': room(you('Hello!'), ai('Hello Jane. How can I help?'), notice('bad', 'Warning! Memory in use: 4%', 'Your messages may be removed.'), problem('I only said hello.<br>What did I do wrong?'), prompt('', { mid: ring(4, 'bad') })),
  'Đợi tới khi chạm giới hạn mới cảnh báo.': room(Q, A, notice('bad', 'This chat is full', 'You can’t send more messages.'), problem('Why tell me only now?<br>I am in the middle of my work.'), prompt('And what is the pri', { mid: ring(100, 'bad'), right: `<span style="opacity:.35">${icon('lock', 30)}</span>` })),

  // Accessibility
  'Thanh đo có giá trị dạng chữ (`role="meter"`).': crop(h1('Chat memory'), wide('64% used', 64, 'ok', 'Fine'), code('<div role="meter" aria-valuenow="64"', '     aria-valuetext="64% used, fine">'), speech('Chat memory, 64% used, fine')),
  'Chỉ thông báo khi vượt ngưỡng.': crop(h1('Chat memory'), between('<b>From 60% to 74%</b>', small('Nothing is read')), meter(74, 'ok', 12), between('<b>At 75%</b>', small('Read once')), meter(75, 'warn', 12), speech('Chat memory is 75% full'), between('<b>At 100%</b>', small('Read once')), meter(100, 'bad', 12), speech('Chat memory is full')),
  'Chỉ dùng màu để thể hiện mức.': room(Q, A, problem('A green dot, then a yellow dot.<br>How much space do I have?'), prompt('', { mid: '<i style="width:20px;height:20px;border-radius:50%;background:#e0a100"></i>' })),

  // Layout & positioning
  'Đặt chỉ báo gần ô nhập prompt.': room(top('<span></span>'), Q, A, tag('Right where you type'), prompt('', { mid: show(ring(64)) })),
  'Bấm vào thì hiện chi tiết trong popover.': room(Q, div('border:1.5px solid #cdd3d9;border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.16);padding:18px 20px;display:flex;flex-direction:column;gap:12px;width:360px', between(h2('Chat memory'), '<b>64%</b>'), meter(64, 'blue', 12), ...[['Messages', '38%'], ['Files', '22%'], ['Rules', '4%']].map(([a, b]) => between(`<span>${a}</span>`, `<b>${b}</b>`)), btn('Remove files', 'outline', 'sm')), prompt('', { mid: ring(64) })),
  'Để chỉ báo tranh giành với cuộc hội thoại.': room(div('background:#0058c2;border-radius:14px;padding:20px;color:#fff;text-align:center', '<div style="font-size:60px;font-weight:700;line-height:1.1">64%</div>', '<b>OF MEMORY USED</b>', '<div style="height:12px"></div>', meter(64, '#ffd66b', 20)), Q, A, problem('I came here to read the answer.'), prompt()),
}
