import { btn, crop, div, field, h1, h2, p, problem, small, tag } from '../kit.mjs'
import { gap } from '../data.mjs'

const solid = '#7d8791'
const solidInput = (label, value) => div('display:flex;flex-direction:column;gap:8px', `<b style="font-size:18px">${label}</b>`, div(`height:56px;border:2px solid ${solid};border-radius:9px;display:flex;align-items:center;padding:0 18px;font-size:20px`, value))
const dashedInput = (label, value) => div('display:flex;flex-direction:column;gap:8px', `<b style="font-size:18px">${label}</b>`, div('height:56px;border:2.5px dashed #7a8794;border-radius:9px;display:flex;align-items:center;padding:0 18px;font-size:20px;color:#5a626b', value))

export default {
  'Dùng viền **liền** trong UI.': crop(
    h1('Contact'),
    solidInput('Name', 'Jane Miller'),
    solidInput('Email', 'jane@acme.com'),
    div('display:flex', `<span class="btn" style="border:2px solid ${solid};background:#fff;width:100%">Save contact</span>`),
    gap(2),
    tag('Solid border on every control'),
  ),
  'Dùng viền nét đứt ngoài vùng thả file (dropzone) và placeholder trống.': crop(
    h1('Contact'),
    dashedInput('Name', 'Add a name'),
    div('border:2.5px dashed #7a8794;border-radius:12px;padding:18px 22px;display:flex;flex-direction:column;gap:6px', h2('Acme'), small('jane@acme.com')),
    gap(2),
    problem('A dashed box? I thought I could drop a file here.'),
  ),
  'Dùng cùng lúc viền và shadow đậm trên cùng một card.': crop(
    h1('Plan'),
    div('border:2px solid #7d8791;border-radius:12px;padding:22px 24px;display:flex;flex-direction:column;gap:12px;box-shadow:0 14px 30px rgba(0,0,0,.45)', h2('OXU Team'), p('Jane Miller · jane@acme.com'), btn('Upgrade plan')),
    gap(10),
    problem('Border plus shadow: this card feels heavy.'),
  ),
}
