import { badge, between, btn, card, center, code, crop, div, h1, h2, icon, keys, lines, link, p, problem, setting, small, speech, tag, toggle } from '../kit.mjs'
import { app, layer, outline, phoneBar } from '../nav.mjs'
import { gap, timeline } from '../data.mjs'
import { popup } from '../surface.mjs'
import { buttons, cookies, pair, site } from '../feedback.mjs'

const manage = btn('Manage preferences', 'outline', 'sm')
const page = h1('Office furniture') + lines(92, 84, 96, 60, 88, 94)
const say = (t) => `<div style="font-size:18px;line-height:1.4">${t}</div>`
const ask = say('We use cookies to count visits and show ads.<br>You choose.')
const head = '<b style="font-size:21px">Cookies on this site</b>'
const pref = (t, d, on) => setting(t, d, typeof on === 'string' ? `<b style="font-size:17px;color:#5a626b;white-space:nowrap">${on}</b>` : toggle(on))
const box = (...c) => card(head, ...c)

export default {
  // Content
  'Giải thích cookie dùng để làm gì bằng ngôn ngữ đơn giản.': crop(h1('Cookies on this site'), p('Cookies are small files. We use them to:'), ...[['lock', 'Keep you signed in'], ['chart', 'See which pages people read'], ['star', 'Show ads you may like']].map(([i, t]) => div('display:flex;gap:14px;align-items:center;font-size:20px;font-weight:500', icon(i, 28, '#006eee'), t)), gap(2), p('You choose the last two.'), buttons(...pair())),
  'Có Accept all, Reject all và Manage preferences.': crop(h1('Office furniture'), lines(90, 76), gap(6), box(ask, div('position:relative', div('display:flex;flex-direction:column;gap:10px', btn('Accept all'), btn('Reject all'), btn('Manage preferences', 'outline')), outline('inset:-8px')))),
  'Link tới Cookie / Privacy Policy.': crop(h1('Office furniture'), lines(90, 76), gap(6), box(ask, div('position:relative;display:flex;gap:26px;align-self:flex-start', link('Cookie Policy'), link('Privacy Policy'), outline('inset:-8px -12px')), buttons(...pair(), btn('Manage', 'outline', 'sm')))),
  'Tick sẵn các nhóm không bắt buộc.': crop(h1('Your cookies'), pref('Necessary', 'Keeps the site working', 'Always on'), pref('Analytics', 'Counts visits', true), pref('Marketing', 'Shows ads', true), btn('Save my choices'), problem('I never turned these on.')),
  'Giấu Reject sau nhiều bước.': crop(h1('How do I say no?'), ...[['1', 'Press “Manage preferences”'], ['2', 'Open “Our 84 partners”'], ['3', 'Scroll to the end'], ['4', 'Press “Reject all”']].map(([n, t]) => div('display:flex;gap:14px;align-items:center;font-size:20px;font-weight:500', `<span style="width:36px;display:inline-flex;justify-content:center">${badge(n)}</span>`, t)), gap(4), problem('Yes takes 1 press.<br>No takes 4.')),
  'Viết câu chữ khiến người dùng thấy có lỗi.': crop(h1('Office furniture'), lines(90, 76), gap(6), box(say('Our small team works hard for you.<br>Please help us with cookies.'), btn('Yes, I want to help'), btn('No, I don’t care about your team', 'outline')), problem('I only want to say no to cookies.')),

  // Consent rules
  'Chỉ tải cookie không bắt buộc sau khi có đồng ý.': crop(h1('What loads, and when'), timeline([['globe', '#006eee', '<b>Jane opens the site</b>', 'Only necessary cookies load'], ['check', '#217403', '<b>Jane presses “Accept all”</b>', 'Jane’s choice is saved'], ['chart', '#006eee', '<b>Now analytics and ads load</b>', 'Not one second earlier']].map((r) => (r[0] === 'globe' ? ['monitor', ...r.slice(1)] : r))), tag('No choice yet = nothing extra loads')),
  'Nhóm cookie theo loại (Necessary, Analytics, Marketing).': crop(h1('Your cookies'), pref('Necessary', 'Keeps the site working', 'Always on'), pref('Analytics', 'Counts visits', false), pref('Marketing', 'Shows ads you may like', false), btn('Save my choices')),
  'Cho đổi lựa chọn bất cứ lúc nào, ví dụ từ footer.': site(page, layer('left:0;right:0;bottom:0;background:#f1f3f6;border-top:1.5px solid #dbe0e5;padding:26px 28px;display:flex;flex-direction:column;gap:16px', '<b>OXU</b>', div('display:flex;gap:26px;font-size:18px;align-items:center', '<span>Contact</span>', '<span>Privacy</span>', div('position:relative', link('Change cookie choices'), outline('inset:-8px -12px'))), tag('On every page'))),
  'Coi việc cuộn trang hoặc đóng banner là đồng ý.': site(page, cookies('', between(head, icon('x', 26)), say('If you scroll or close this, you accept all cookies.'), problem('I closed it. I did not say yes.'))),
  'Hỏi lại mỗi lần truy cập khi người dùng đã chọn.': crop(h1('Office furniture'), ...['Monday', 'Tuesday', 'Wednesday'].map((d) => card(between(`<b>${d}</b>`, small('You pressed “Reject all”')), say('Can we use cookies?'))), problem('I said no on Monday.<br>Why ask me every day?')),

  // Accessibility
  'Banner dùng được bằng bàn phím và nằm sớm trong thứ tự Tab.': crop(small('First Tab on the page'), box(ask, buttons(btn('Accept all', 'primary', 'sm ring'), btn('Reject all', 'primary', 'sm'), btn('Manage', 'outline', 'sm'))), keys('Tab', '-Next button', 'Enter', '-Choose'), speech('Cookies on this site, Accept all, button')),
  'Dùng nút thật, nhãn rõ ràng.': crop(h1('Office furniture'), box(ask, buttons(...pair())), code('<button>Accept all</button>', '<button>Reject all</button>'), speech('Reject all, button')),
  'Giữ chặt focus trong banner không chặn trang.': site(page, cookies('', head, buttons(btn('Accept all', 'primary', 'sm ring'), btn('Reject all', 'primary', 'sm'), manage), keys('Tab', '-Back to “Accept all” again'), problem('I see the page, but Tab won’t leave this box.'))),
  'Chỉ dùng màu để thể hiện lựa chọn đang chọn.': crop(h1('Your cookies'), ...[['Necessary', '#217403'], ['Analytics', '#d42222'], ['Marketing', '#217403']].map(([t, c]) => div('display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #e3e6ea;padding:6px 0 14px', `<b>${t}</b>`, `<i style="width:64px;height:34px;border-radius:17px;background:${c}"></i>`)), btn('Save my choices'), problem('I can’t tell red from green.<br>Which ones are on?')),

  // Visual design
  'Accept và Reject có độ nổi bật **ngang nhau**.': crop(h1('Office furniture'), lines(90, 76), gap(6), box(ask, div('position:relative;display:grid;grid-template-columns:1fr 1fr;gap:12px', btn('Accept all'), btn('Reject all'), outline('inset:-8px'))), tag('Same size, same color')),
  'Banner gọn.': site(page, cookies('', say('We use cookies to count visits and show ads. You choose.'), buttons(...pair(), manage)), layer('left:28px;top:254px', tag('Two lines. The page stays readable'))),
  'Làm Reject trông như bị vô hiệu hoá hoặc là hành động phụ.': crop(h1('Office furniture'), lines(90, 76), gap(6), box(ask, btn('Accept all'), div('height:56px;border-radius:9px;background:#f1f3f6;color:#b4bbc3;display:flex;align-items:center;justify-content:center;font-weight:600', 'Reject all')), problem('It looks like I can’t press Reject.')),
  'Che cả trang, trừ khi luật yêu cầu.': popup({ behind: page, dim: 0.9, trouble: 'I can’t see the site at all.' }, h2('Before you go on'), say('We use cookies to count visits and show ads.'), buttons(...pair())),

  // Layout & positioning
  'Hiện banner ở cạnh dưới màn hình trong lần truy cập đầu.': site(page, layer('left:28px;top:254px', tag('First visit only')), cookies('', head, say('We use cookies to count visits and show ads.'), buttons(...pair(), manage), outline('inset:-10px 8px 6px'))),
  'Mở phần tuỳ chọn trong dialog hoặc side panel.': popup({ behind: page }, between(h2('Your cookies'), icon('x', 26)), pref('Necessary', 'Keeps the site working', 'Always on'), pref('Analytics', 'Counts visits', false), pref('Marketing', 'Shows ads', false), btn('Save my choices')),
  'Che điều hướng chính hoặc CTA chính.': app(phoneBar(), h1('Oslo chair'), '<b style="font-size:24px">$190.00</b>', lines(92, 84, 60), gap(4), problem('The Buy button is under this.'), layer('left:24px;right:24px;bottom:18px', btn('Buy now')), layer('left:0;right:0;bottom:0;height:172px;z-index:3;background:#fff;border-top:2px solid #cdd3d9;box-shadow:0 -8px 24px rgba(0,0,0,.14);padding:18px 24px;display:flex;flex-direction:column;gap:12px', say('We use cookies to count visits<br>and show ads.'), buttons(...pair()))),
  'Mặc định chặn trang trên mobile bằng banner toàn màn hình.': app(phoneBar(), layer('inset:-82px 0 0;background:#fff;z-index:3;padding:46px 24px;display:flex;flex-direction:column;gap:16px', h1('Cookies'), say('We use cookies to count visits and show ads. Choose before you go on.'), btn('Accept all'), btn('Reject all'), btn('Manage preferences', 'outline'), problem('Where is the page I opened?'))),
}
