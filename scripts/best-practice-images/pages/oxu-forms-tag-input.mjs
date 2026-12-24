import {
  badge, btn, center, chip, chipField, code, crop, cursor, div, error, h1, h2, icon, keycap, keys, menu, p, phone, problem, row, silence, small, speech, stack, tag,
} from '../kit.mjs'

const skills = ['Research', 'Writing']
const count = (t) => div('display:flex;justify-content:space-between;margin-top:-8px', small('Press Enter to add a skill'), small(t))

export default {
  // Content & usability
  'Tạo tag khi nhấn Enter hoặc dấu phẩy.': crop(h1('Your skills'), chipField('Skills', skills, 'Prototyping', 'focus'), keys('Enter ↵', '-or', ',', '-adds “Prototyping”'), btn('Save')),
  'Gợi ý tag đã có khi người dùng gõ.': crop(h1('Your skills'), chipField('Skills', skills, 'des', 'focus'), menu('>Design systems', 'Design research', 'Desktop apps'), small('Or press Enter to add “des”.')),
  'Hiện giới hạn từ đầu, như số tag hoặc số ký tự tối đa.': crop(h1('Your skills'), chipField('Skills', skills, ''), div('display:flex;justify-content:space-between;margin-top:-8px', small('Up to 10 skills, 20 characters each'), '<b style="font-size:18px">2/10</b>'), btn('Save')),
  'Tạo tag trùng lặp.': crop(h1('Your skills'), chipField('Skills', ['Research', 'research', 'Research', 'RESEARCH'], ''), btn('Save'), problem('Four tags, one skill.')),
  'Tự ý thay đổi những gì người dùng đã gõ.': crop(h1('Your skills'), small('You typed'), div('font:600 22px ui-monospace,Menlo,monospace', 'iOS, GraphQL'), small('We saved'), chipField('Skills', ['Ios', 'Graph ql'], ''), problem('That’s not how it’s spelled.')),
  'Cho phép tag rỗng.': crop(h1('Your skills'), chipField('Skills', ['Research', chip('&nbsp;&nbsp;&nbsp;&nbsp;'), 'Writing', chip('&nbsp;&nbsp;&nbsp;&nbsp;')], ''), btn('Save'), problem('What are these empty tags?')),

  // Accessibility
  'Gắn nhãn cho input và thông báo tag được thêm hoặc xoá bằng live region.': crop(h1('Your skills'), tag('<label for="skills">'), chipField('Skills', ['Research', 'Writing', 'Design'], ''), tag('aria-live="polite"'), speech('Design added. 3 skills.')),
  'Mỗi nút xoá có nhãn như "Remove tag: Design".': crop(h1('Your skills'), chipField('Skills', ['Research', `<span class="chip">Design<span class="ring" style="border-radius:4px;display:flex;outline-offset:2px">${icon('x', 18)}</span></span>`]), tag('aria-label="Remove tag: Design"'), speech('Remove tag: Design, button'), btn('Save')),
  'Backspace xoá tag cuối khi ô nhập đang trống.': crop(h1('Your skills'), chipField('Skills', ['Research', '<span class="chip" style="outline:3px solid #006eee">Writing</span>'], '', 'focus'), keys('⌫ Backspace', '-Removes “Writing”'), speech('Writing removed. 1 skill.')),
  'Chỉ cho thao tác với tag bằng chuột. Ẩn tag với trình đọc màn hình.': crop(h1('Your skills'), div('position:relative', chipField('Skills', ['Research', 'Writing']), cursor(112, 58)), div('display:flex;gap:12px;align-items:center;margin-top:10px', keycap('Tab', true), keycap('⌫', true)), silence('Skills, empty'), problem('I can’t reach or hear my tags.')),

  // Visual design
  'Chip đồng nhất, có icon xoá (×) rõ ràng.': crop(h1('Your skills'), chipField('Skills', ['Research', 'Writing', 'Design', 'Figma', 'Workshops', 'SQL'], ''), small('Same shape, same color, same ×.'), btn('Save')),
  'Tag không hợp lệ có style lỗi và thông báo.': crop(h1('Invite people'), chipField('Email addresses', ['jane@acme.com', `<span class="chip bad">${icon('warning', 18)}leo@acme${icon('x', 16)}</span>`], ''), error('“leo@acme” isn’t a full email address.'), btn('Send invites')),
  'Chỉ dùng màu để báo tag không hợp lệ.': crop(h1('Invite people'), chipField('Email addresses', ['jane@acme.com', '<span class="chip" style="background:#fde8e8;color:#b91c1c">leo@acme<svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg></span>'], ''), btn('Send invites'), problem('Why is one of them pink?')),
  'Thu nhỏ nút xoá dưới kích thước chạm.': phone(h2('Your skills'), chipField('Skills', ['Research', 'Writing'].map((t) => `<span class="chip">${t}<span style="border:1.5px dashed #dc2626;display:flex">${icon('x', 9)}</span></span>`)), div('display:flex', '<span class="tag">9px</span>'), problem('It takes me five taps<br>to remove one tag.')),

  // Layout & positioning
  'Tag xuống dòng bên trong trường nhập.': crop(h1('Your skills'), chipField('Skills', ['Research', 'Writing', 'Prototyping', 'Design systems', 'Workshops'], '', 'focus'), small('Tags wrap, and you keep typing after the last one.'), btn('Save')),
  'Gợi ý hiện dưới input.': crop(h1('Your skills'), chipField('Skills', ['Research'], 'pro', 'focus'), div('border:2.5px dashed #7427c4;border-radius:14px;padding:16px 8px 8px;margin-top:-6px', menu('>Prototyping', 'Product strategy', 'Project planning'))),
  'Đặt chiều cao tối đa và cho cuộn khi có nhiều tag.': crop(h1('Your skills'), `<div class="field"><label>Skills</label><div data-bleed class="chips" style="height:158px;overflow:hidden;align-content:flex-start;padding-right:30px">${['Research', 'Writing', 'Prototyping', 'Design systems', 'Workshops', 'SQL', 'Figma', 'Interviews', 'Surveys', 'Roadmaps'].map((t) => chip(t)).join('')}<div style="position:absolute;right:8px;top:10px;width:9px;height:70px;border-radius:5px;background:#8e9ba8"></div></div></div>`, small('10 skills. Scroll to see them all.'), btn('Save')),
  'Để trường nhập cao mãi không giới hạn.': crop(h1('Your skills'), chipField('Skills', ['Research', 'Writing', 'Prototyping', 'Design systems', 'Workshops', 'SQL', 'Figma', 'Interviews', 'Surveys', 'Roadmaps', 'Analytics', 'Copywriting', 'Facilitation', 'Usability tests', 'Accessibility', 'Storytelling', 'Planning'], ''), problem('The rest of the form is gone.')),
  'Đặt tag bên ngoài trường mà không có liên kết rõ ràng.': crop(h1('Your skills'), chipField('Skills', [], ''), btn('Save'), div('height:70px'), '<hr>', div('display:flex;gap:10px;justify-content:flex-end', chip('Research'), chip('Writing')), problem('Are these mine, or suggestions?')),
}
