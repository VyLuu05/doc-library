// Building blocks for the "Nên / Không nên" illustrations. Everything returns an HTML string.

const PATHS = {
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  x: '<path d="M5 5l14 14M19 5L5 19"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.600 8 7"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>',
  bell: '<path d="M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4"/>',
  chevron: '<path d="M9 5l7 7-7 7"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  mobile: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  volume: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M19 6a8 8 0 010 12"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9zM16 9.500l5 5M21 9.500l-5 5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.500v.5"/>',
  warning: '<path d="M12 3l10 18H2zM12 10v5M12 17.500v.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  gear: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  out: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
  pencil: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4M5 13v7h14v-7"/>',
  more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>',
  star: '<path d="M12 3l2.700 6 6.300.600-4.800 4.300 1.500 6.300L12 17l-5.700 3.200 1.500-6.300L3 9.600 9.300 9z"/>',
}
export const icon = (name, size = 24, color = 'currentColor') => {
  if (!PATHS[name]) throw new Error(`Unknown icon "${name}"`)
  return `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PATHS[name]}</svg>`
}

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Frames
export const crop = (...c) => `<div class="frame crop"><div class="in">${c.join('')}</div></div>`
export const browser = (...c) => `<div class="frame browser"><div class="bar"><i></i><i></i><i></i></div><div class="in">${c.join('')}</div></div>`
export const phone = (...c) => `<div class="frame phone"><div class="in">${c.join('')}</div></div>`
/** Same frame, page dimmed behind a centred modal. */
export const modal = (behind, ...c) => `<div class="frame browser"><div class="bar"><i></i><i></i><i></i></div><div class="in">${behind}</div><div class="scrim"><div class="dialog">${c.join('')}</div></div></div>`

// Layout
export const div = (style, ...c) => `<div style="${style}">${c.join('')}</div>`
export const row = (...c) => `<div class="row">${c.join('')}</div>`
export const between = (...c) => `<div class="row between">${c.join('')}</div>`
export const center = (...c) => `<div class="stack mid">${c.join('')}</div>`
export const stack = (gap, ...c) => `<div class="stack" style="gap:${gap}px">${c.join('')}</div>`
export const card = (...c) => `<div class="card">${c.join('')}</div>`
export const danger = (...c) => `<div class="card danger">${c.join('')}</div>`
export const hr = () => '<hr>'
export const push = () => '<div style="flex:1"></div>'

// Text
export const h1 = (t) => `<div class="h1">${t}</div>`
export const h2 = (t) => `<div class="h2">${t}</div>`
export const p = (t) => `<div class="p">${t}</div>`
export const small = (t) => `<div class="small">${t}</div>`
export const link = (t) => `<span class="link">${t}</span>`
/** The user's problem, in red (only for "Không nên"). */
export const problem = (t) => `<div class="problem">${t}</div>`
/** Purple annotation for things you can't see: ARIA, heading level, size. */
export const tag = (t) => `<span class="tag">${esc(t)}</span>`
export const badge = (t, kind = 'grey') => `<span class="badge ${kind}">${t}</span>`
export const speech = (t) => `<div class="speech">${icon('volume', 24)}<span>“${t}”</span></div>`
export const silence = (t) => `<div class="speech">${icon('mute', 24)}<span>${t}</span></div>`
export const alert = (kind, t) => `<div class="alert ${kind}">${icon({ ok: 'check', info: 'info', bad: 'warning' }[kind], 24)}<span>${t}</span></div>`
export const lines = (...widths) => `<div class="stack" style="gap:12px">${widths.map((w) => `<div class="line" style="width:${w}%"></div>`).join('')}</div>`

// Controls
export const btn = (t, kind = 'primary', cls = '') => `<div class="btn ${kind} ${cls}">${t}</div>`
export const field = (label, value, state = '') => `<div class="field"><label>${label}</label><div class="input ${state}">${value}${state === 'focus' ? '<b class="caret"></b>' : ''}</div></div>`
export const toggle = (on) => `<span class="toggle ${on ? 'on' : ''}"><i></i></span>`
export const setting = (title, desc, right) => `<div class="setting"><div><b>${title}</b>${desc ? `<div class="small">${desc}</div>` : ''}</div>${right}</div>`
export const nav = (ic, t, right = icon('chevron', 22, '#8a94a0')) => `<div class="nav">${ic ? icon(ic, 26, '#006eee') : ''}<b>${t}</b>${right}</div>`
export const keycap = (t, off) => `<span class="key ${off ? 'off' : ''}">${t}</span>`
export const cursor = (x, y) => `<svg style="position:absolute;left:${x}px;top:${y}px;z-index:5" width="38" height="38" viewBox="0 0 24 24" fill="#000" stroke="#fff" stroke-width="1.500"><path d="M5 2l14 11-6.500.800L16 21l-3 1.300-3.300-7L5 19.500z"/></svg>`
export const measure = (t, width = '100%') => `<div class="measure" style="width:${width}"><span class="tag">${t}</span></div>`

// People
export const avatar = (initials = 'JM', size = 96, color = '#006eee', radius = '50%') =>
  `<span class="avatar" style="width:${size}px;height:${size}px;border-radius:${radius};background:${color};font-size:${Math.round(size * 0.36)}px">${initials}</span>`
export const neutralAvatar = (size = 96) => `<span class="avatar" style="width:${size}px;height:${size}px;background:#e3e8ed">${icon('user', size * 0.55, '#66717d')}</span>`
export const stat = (n, t, cls = '') => `<div class="stat ${cls}"><b>${n}</b><span>${t}</span></div>`

export const CSS = `
*{box-sizing:border-box;margin:0}
body{width:719px;height:874px;background:#fff;font:400 21px/1.4 Inter,sans-serif;color:#0b0c0e;-webkit-font-smoothing:antialiased;overflow:hidden}
.stage{position:absolute;inset:0 0 auto;height:668px;background:#cfe2fa;border-radius:28px 28px 0 0;overflow:hidden}
.verdict{position:absolute;top:673px;left:0;right:0;height:67px;border-radius:0 0 28px 28px;color:#fff;font-weight:600;font-size:23px;display:flex;align-items:center;gap:14px;padding-left:27px}
.do .verdict{background:#217403}.dont .verdict{background:#dc2626}
.caption{position:absolute;top:766px;left:26px;right:22px;font-size:25px;line-height:36px;color:#444}
.caption code{font:500 22px ui-monospace,Menlo,monospace;background:#f0f1f3;border-radius:5px;padding:1px 6px}
.frame{position:absolute;background:#fff;border:13px solid #8e9ba8;border-bottom:0;overflow:hidden}
.crop{left:82px;top:67px;width:700px;height:601px;border-radius:44px 0 0 0}
.crop .in{width:608px;padding:38px 41px 20px}
.browser{left:41px;top:57px;width:638px;height:611px;border-radius:30px 30px 0 0}
.browser .bar{height:44px;background:#e9edf2;display:flex;gap:8px;align-items:center;padding-left:20px}
.browser .bar i{width:12px;height:12px;border-radius:50%;background:#aab4bf}
.browser .in{padding:30px 36px 20px;height:554px}
.phone{left:144px;top:57px;width:431px;height:611px;border-radius:52px 52px 0 0}
.phone .in{padding:36px 28px 20px}
.in{position:relative;height:100%;display:flex;flex-direction:column;gap:18px}
.stack{display:flex;flex-direction:column;gap:14px}.mid{align-items:center;text-align:center}
.row{display:flex;align-items:center;gap:14px}.between{justify-content:space-between}
.h1{font-size:33px;font-weight:700;line-height:1.200;letter-spacing:-.01em}
.h2{font-size:24px;font-weight:600;line-height:1.300}
.p{color:#3f444a}.p b{color:#0b0c0e}
.small{font-size:18px;color:#5a626b;line-height:1.400;font-weight:400}
b{font-weight:600}
hr{border:0;border-top:1px solid #e3e6ea;width:100%}
.link{color:#006eee;font-weight:600;white-space:nowrap}
.problem{color:#dc2626;font-weight:600;font-size:20px;text-align:center}
.tag{display:inline-block;background:#7427c4;color:#fff;font:600 17px/1.300 ui-monospace,Menlo,monospace;padding:5px 10px;border-radius:6px;white-space:nowrap;align-self:flex-start}
.badge{font-size:17px;font-weight:600;padding:4px 12px;border-radius:99px;white-space:nowrap;background:#eceff2;color:#434b54}
.badge.ok{background:#e9f7e2;color:#1d6803}.badge.warn{background:#fff1d6;color:#8a4b00}.badge.bad{background:#fde8e8;color:#b91c1c}.badge.blue{background:#e8f2ff;color:#0058c2}
.speech{background:#0b0c0e;color:#fff;border-radius:9px;padding:15px 18px;display:flex;gap:13px;align-items:center;font-size:20px;font-weight:500}
.alert{border-radius:9px;padding:14px 16px;display:flex;gap:12px;font-weight:500;font-size:20px;border:1.500px solid;align-items:flex-start}
.alert .i{margin-top:2px}
.alert.ok{background:#eefae6;border-color:#b3dd9b;color:#1d6803}.alert.info{background:#e8f2ff;border-color:#a9cdfa;color:#0b4a94}.alert.bad{background:#fdecec;border-color:#f3b4b4;color:#b91c1c}
.i{flex:none}
.line{height:14px;border-radius:7px;background:#e3e8ed}
.card{border:1.500px solid #dbe0e5;border-radius:12px;padding:20px 22px;display:flex;flex-direction:column;gap:14px}
.card.danger{border-color:#ef9a9a;background:#fff7f7}
.btn{height:58px;border-radius:9px;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:600;font-size:20px;padding:0 22px;white-space:nowrap;flex:none}
.row>.btn.grow{flex:1}
.btn.sm{height:44px;font-size:18px;padding:0 16px;align-self:flex-start}.row>.btn.sm{align-self:center}
.btn.primary{background:#006eee;color:#fff}.btn.outline{border:1.500px solid #cdd3d9;background:#fff}.btn.red{background:#dc2626;color:#fff}.btn.redline{border:1.500px solid #dc2626;color:#c81e1e;background:#fff}
.btn.ring,.ring{outline:3px solid #006eee;outline-offset:4px}
.field{display:flex;flex-direction:column;gap:8px;width:100%}.field label{font-weight:600;font-size:18px}
.input{height:56px;border:1.500px solid #cdd3d9;border-radius:9px;display:flex;align-items:center;padding:0 18px;font-size:20px;white-space:nowrap;background:#fff}
.input.focus{border:2.500px solid #006eee;box-shadow:0 0 0 4px #cfe3fc}.caret{width:2px;height:26px;background:#006eee;margin-left:2px}
.toggle{width:56px;height:32px;border-radius:16px;background:#aeb7c0;padding:4px;display:flex;flex:none}.toggle i{width:24px;height:24px;border-radius:50%;background:#fff}.toggle.on{background:#006eee;justify-content:flex-end}
.setting{display:flex;justify-content:space-between;align-items:center;gap:20px;padding-bottom:16px;border-bottom:1px solid #e3e6ea}
.nav{display:flex;align-items:center;gap:16px;padding:0 0 17px;border-bottom:1px solid #e3e6ea}.nav b{flex:1}
.key{border:1.500px solid #b9c1c9;border-bottom-width:4px;border-radius:8px;padding:7px 15px;font-weight:600;font-size:18px;background:#f8f9fa}.key.off{color:#a3abb3;text-decoration:line-through;text-decoration-color:#dc2626;text-decoration-thickness:3px}
.scrim{position:absolute;inset:0;background:rgba(15,23,32,.55);display:flex;align-items:center;justify-content:center}
.dialog{background:#fff;border-radius:16px;padding:28px;width:500px;display:flex;flex-direction:column;gap:18px;box-shadow:0 16px 40px rgba(0,0,0,.25)}
.measure{height:32px;display:flex;align-items:center;justify-content:center;background:linear-gradient(#7427c4,#7427c4) center/100% 2px no-repeat;border:solid #7427c4;border-width:0 2px}
.measure .tag{align-self:center}
.avatar{display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:600;flex:none;border-radius:50%}
.stat{display:flex;flex-direction:column;align-items:center;flex:1}.stat b{font-size:28px;font-weight:700}.stat span{font-size:17px;color:#5a626b}
.outline-tag{outline:2.500px dashed #7427c4;outline-offset:10px;border-radius:6px}
`

export const page = (kind, caption, body) => `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&subset=vietnamese&display=block">
<style>${CSS}</style><body class="${kind}"><div class="stage">${body}</div>
<div class="verdict">${icon(kind === 'do' ? 'check' : 'x', 25)}${kind === 'do' ? 'Nên' : 'Không nên'}</div>
<div class="caption"><span>${esc(caption).replace(/`([^`]+)`/g, '<code>$1</code>')}</span></div>`
