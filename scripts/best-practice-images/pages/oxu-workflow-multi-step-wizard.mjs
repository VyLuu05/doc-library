import { alert, crop, div, error, field, h1, link, problem, small, speech, tag } from '../kit.mjs'
import { layer, mini, minis, outline } from '../nav.mjs'
import { gap } from '../data.mjs'
import { backNext, segs, steps } from '../flow.mjs'

const NAMES = ['You', 'Company', 'Plan', 'Check']
const form = [field('Company name', 'Acme'), field('Country', 'Vietnam')]
const mb = (style, t, kind) => layer(`bottom:16px;height:36px;border-radius:7px;padding:0 12px;font-size:15px;font-weight:600;display:flex;align-items:center;${kind ? 'background:#006eee;color:#fff' : 'border:1.5px solid #cdd3d9;background:#fff'};${style}`, t)
const mp = (t) => layer('left:18px;right:18px;top:18px', `<b style="font-size:18px">${t}</b>`, '<div style="height:12px"></div>', ...[1, 2].map(() => '<div style="height:34px;border:1.5px solid #cdd3d9;border-radius:7px;margin-bottom:12px"></div>'))

export default {
  // Content
  'Tiêu đề bước ngắn, rõ.': crop(small('Step 2 of 4'), div('position:relative;align-self:flex-start', h1('Your company'), outline('inset:-8px -12px')), ...form, backNext(), tag('Two words say what this step is')),
  'Hiện "Step X of Y".': crop(div('position:relative;align-self:flex-start', '<b>Step 2 of 4</b>', outline('inset:-8px -12px')), segs(4, 2), h1('Your company'), ...form, backNext()),
  'Giấu tổng số bước.': crop('<b>Next step</b>', h1('Your company'), ...form, backNext(), problem('How many more are there? 2? 20?')),

  // Accessibility
  'Chuyển focus tới tiêu đề bước khi đổi bước.': crop(small('Step 2 of 4'), '<div class="h1 ring" style="align-self:flex-start;border-radius:4px">Your company</div>', ...form, backNext(), speech('Step 2 of 4, Your company, heading')),
  'Thông báo lỗi và link tới trường bị lỗi.': crop(h1('Your company'), alert('bad', `<b>Fix 2 things to continue</b><br>${['Add a company name', 'Choose a country'].map((t) => `<span style="text-decoration:underline">${t}</span>`).join('<br>')}`), field('Company name', '', 'bad'), div('margin-top:-10px', error('Add a company name')), field('Country', '', 'bad'), div('margin-top:-10px', error('Choose a country'))),
  'Chỉ dựa vào màu của thanh tiến độ.': crop(div('display:flex;gap:8px', ...['#217403', '#e0a100', '#dbe0e5', '#dbe0e5'].map((c) => `<i style="flex:1;height:14px;border-radius:7px;background:${c}"></i>`)), h1('Your company'), ...form, backNext(), problem('Green, yellow, grey. Which step is this?')),

  // Layout & positioning
  'Thanh tiến độ đặt phía trên nội dung.': crop(div('position:relative;padding:6px 0', steps(NAMES, 1), outline('inset:-6px -8px')), gap(4), h1('Your company'), ...form, backNext()),
  'Back bên trái, Continue bên phải.': crop(small('Step 2 of 4'), h1('Your company'), ...form, div('position:relative', backNext(), outline('left:-9px;top:-9px;width:103px;height:76px'), outline('right:-9px;top:-9px;width:148px;height:76px')), div('display:flex;justify-content:space-between;margin-top:4px', tag('Left: go back'), tag('Right: go on'))),
  'Đổi vị trí nút giữa các bước.': crop(h1('Create your account'), minis(mini('Step 1', { h: 290 }, mp('About you'), mb('left:18px', 'Back'), mb('right:18px', 'Continue', 1)), mini('Step 2', { h: 290 }, mp('Your company'), mb('left:18px', 'Continue', 1), mb('right:18px', 'Back'))), problem('I pressed the same place and went back.')),
}
