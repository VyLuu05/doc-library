import { crop, cursor, div, h1, h2, small, tag } from '../kit.mjs'
import { layer } from '../nav.mjs'
import { actions, no, popup, yes } from '../surface.mjs'

// A photo tile with a black overlay and white text on top.
const photo = (bg, alpha, title, sub) => div('position:relative;height:300px;border-radius:12px;overflow:hidden;' + `background:${bg}`,
  layer(`inset:0;background:rgba(0,0,0,${alpha})`),
  layer('left:18px;right:18px;bottom:18px;display:flex;flex-direction:column;gap:4px;color:#fff', `<div style="font-size:28px;font-weight:700;line-height:1.2">${title}</div>`, `<div style="font-size:19px;font-weight:500">${sub}</div>`))
const labelled = (body, t) => div('flex:1;min-width:0;display:flex;flex-direction:column;gap:12px', body, tag(t))

const calm = 'linear-gradient(#3f78c0,#4a86cc)'
const busy = 'radial-gradient(circle at 20% 25%,#f2c14e 0 20%,transparent 21%),radial-gradient(circle at 78% 32%,#e8604c 0 18%,transparent 19%),radial-gradient(circle at 42% 80%,#f2c14e 0 16%,transparent 17%),repeating-linear-gradient(45deg,#2b6f5e 0 16px,#8fd0b0 16px 32px)'

export default {
  'Dùng overlay đen 50% phía sau modal và drawer.': popup({ dim: 0.5, note: 'Black 50% behind the modal' },
    h2('Rename project'), small('Acme website'), actions(no('Cancel'), yes('Save'))),

  'Cho click vào overlay đóng modal quan trọng.': popup({ dim: 0.5, trouble: 'I clicked outside by mistake. My project is gone.', extra: cursor(8, 330) },
    h2('Delete project?'), small('Acme website will be deleted for good.'), actions(no('Cancel'), yes('Delete', 'red'))),

  'Chọn 20% cho hình yên, 50% cho hình rối, để chữ trên hình luôn dễ đọc.': crop(h1('Promotions'),
    div('display:flex;gap:14px', labelled(photo(calm, 0.2, 'Welcome', 'Jane Miller, Acme'), 'Calm photo: 20%'), labelled(photo(busy, 0.5, 'Summer sale', 'Up to 40% off'), 'Busy photo: 50%'))),
}
