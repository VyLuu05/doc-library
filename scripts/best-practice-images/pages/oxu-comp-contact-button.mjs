import { btn, code, crop, div, h1, icon, keys, lines, p, row, speech, tag } from '../kit.mjs'
import { gap } from '../data.mjs'
import { app, fab, layer, mini, minis, miniText, outline, phoneBar, pop, siteBar, tagAt, web } from '../nav.mjs'

const WAYS = [['chat', 'Chat with us'], ['mail', 'Send an email'], ['calendar', 'Book a call']]
const way = ([ic, t], ring) => `<div style="display:flex;align-items:center;gap:14px;height:50px;padding:0 10px;border-radius:8px;white-space:nowrap;${ring ? 'outline:3px solid #006eee' : ''}">${icon(ic, 24, '#006eee')}<span>${t}</span></div>`
/** Contact menu, sitting above the button. */
const menu = (style = '', ways = WAYS, focus = -1, width = 270) => layer(`right:24px;bottom:106px;width:${width}px;background:#fff;border:1.5px solid #cdd3d9;border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.18);padding:16px 14px;z-index:4;${style}`, '<b style="padding:0 10px;font-size:22px">Contact us</b><div style="height:8px"></div>', ...ways.map((w, i) => way(w, i === focus)))
const chat = (style = 'right:24px;bottom:28px', opts = {}) => fab(style, { name: 'chat', ...opts })
const text = lines(96, 90, 94, 62, 92, 86, 95, 70, 90, 84, 93, 66)
const site = (...c) => web(siteBar('Product', 'Pricing'), h1('Pricing'), text, ...c)
const miniFab = (ring, name = 'chat') => fab('right:14px;bottom:14px', { size: 46, name, extra: ring ? 'outline:3px solid #006eee;outline-offset:3px;' : '' })
const miniMenu = (ring, ways = 3) => layer('right:14px;bottom:72px;width:150px;background:#fff;border:1.5px solid #cdd3d9;border-radius:10px;box-shadow:0 8px 20px rgba(0,0,0,.16);padding:8px;font-size:16px;line-height:36px', ...['Chat', 'Email', 'Book a call'].slice(0, ways).map((t, i) => `<div style="padding:0 8px;border-radius:6px;${ring && !i ? 'outline:3px solid #006eee' : ''}">${t}</div>`))

export default {
  // How many
  'Chỉ dùng một FAB mỗi trang.': site(chat(), outline('right:14px;bottom:18px;width:78px;height:78px'), tagAt('right:112px;bottom:41px', 'One floating button')),
  'Đặt nhiều hơn một floating action button trên cùng một màn hình.': site(chat(), chat('right:24px;bottom:100px', { name: 'plus', bg: '#7427c4' }), chat('right:24px;bottom:172px', { name: 'up', bg: '#0b0c0e' }), pop('left:34px;bottom:34px', 'Which one gets me help?')),
  'Dùng contact button khi footer đã có phần liên hệ.': web(siteBar('Product', 'Pricing'), h1('Pricing'), lines(96, 90, 94, 62), chat('right:24px;bottom:28px'),
    layer('left:0;right:0;bottom:0;height:238px;background:#17212b;color:#fff;padding:26px 34px', '<b style="font-size:22px">Contact us</b>', ...[['mail', 'Send an email'], ['chat', 'Chat with us'], ['calendar', 'Book a call']].map(([i, t]) => `<div style="display:flex;gap:12px;align-items:center;margin-top:14px">${icon(i, 22, '#a9cdfa')}${t}</div>`)), pop('left:220px;top:176px', 'The same links, twice.')),

  // Size
  'Dùng độ rộng định sẵn cho menu liên hệ.': site(menu(), chat(), layer('right:24px;bottom:350px;width:270px', '<div class="measure"><span class="tag">Fixed width</span></div>')),
  'Trên mobile, mở menu toàn chiều rộng và toàn chiều cao, phủ lên CTA.': app(phoneBar(), layer('inset:-82px 0 0;background:#fff;z-index:4;padding:34px 24px;display:flex;flex-direction:column;gap:12px', `<div class="row between"><b style="font-size:26px">Contact us</b>${icon('x', 30)}</div>`, p('We reply in a few minutes.'), ...WAYS.map((w) => `<div style="border-bottom:1.5px solid #e3e6ea;padding:8px 0">${way(w)}</div>`), gap(4), tag('Covers the whole screen'))),
  'Đặt chiều cao menu theo số lựa chọn liên hệ.': crop(h1('Contact menu'), minis(mini('2 options', { h: 330 }, miniText(), miniMenu(false, 2), miniFab()), mini('3 options', { h: 330 }, miniText(), miniMenu(false, 3), miniFab())), tag('Taller with more options, same width')),
  'Đổi độ rộng của button hoặc menu; chúng đã được tối ưu cho từng viewport. Chỉ chiều cao button co giãn theo nội dung.': site(menu('bottom:112px;', WAYS, -1, 520), layer('right:24px;bottom:28px;left:94px;z-index:4', btn(`${icon('chat', 24)}Contact us`)), pop('left:70px;top:96px', 'Now it hides the page I was reading.')),

  // Accessibility
  'FAB cần tên truy cập được, như “Contact us”.': crop(h1('Pricing'), lines(90, 82, 60), row(fab('position:relative', { name: 'chat', size: 72, extra: 'position:relative;outline:3px solid #006eee;outline-offset:4px;' })), gap(4), code('<button aria-label="Contact us">'), speech('Contact us, button')),
  'Chuyển focus vào menu khi menu mở và trả focus về button khi đóng; đóng bằng Esc.': crop(h1('Contact menu'), minis(mini('Open: focus goes in', { h: 290 }, miniText(), miniMenu(true), miniFab(false, 'x')), mini('Close: focus goes back', { h: 290 }, miniText(), miniFab(true))), keys('Esc', '-Close the menu')),
  'Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.': web(siteBar('Product', 'Pricing'), h1('Pricing'), lines(96, 90, 94, 62), gap(2), keys('Tab', '-Go to the button'), keys('Enter', '-or', 'Space', '-Open the menu'), chat('right:34px;bottom:38px', { size: 72, extra: 'outline:3px solid #006eee;outline-offset:4px;' })),
}
