// Hình vẽ của ba thẻ chủ đề trên trang chủ.
const ArtUx = () => (
  <svg viewBox="0 0 320 150" aria-hidden="true">
    <path className="art-route" d="M66 104C110 104 98 46 150 46S206 98 262 62" fill="none" stroke="#2f6b4f" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <rect x="34" y="76" width="56" height="56" rx="14" fill="#fff" /><circle cx="62" cy="97" r="8" fill="#2f6b4f" /><path d="M47 121a15 12 0 0 1 30 0z" fill="#2f6b4f" />
    <rect x="122" y="20" width="56" height="52" rx="12" fill="#2f6b4f" /><path d="M134 36h32M134 46h22M134 56h27" stroke="#dcece2" strokeWidth="4" strokeLinecap="round" />
    <g className="art-goal"><circle cx="262" cy="62" r="27" fill="#fff" /><path className="art-check" pathLength="1" d="M250 62l9 9 16-18" fill="none" stroke="#2f6b4f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
  </svg>
)
const ArtPo = () => (
  <svg viewBox="0 0 320 150" aria-hidden="true">
    <rect x="42" y="84" width="236" height="34" rx="9" fill="#fff" opacity=".6" /><rect x="42" y="118" width="236" height="32" rx="9" fill="#fff" opacity=".35" />
    <rect x="58" y="97" width="92" height="8" rx="4" fill="#d9a877" />
    <g className="art-lift"><g transform="rotate(-5 160 54)"><rect x="42" y="34" width="236" height="42" rx="10" fill="#fff" /><rect x="42" y="34" width="8" height="42" rx="4" fill="#8f5522" /><rect x="64" y="47" width="104" height="7" rx="3.5" fill="#8f5522" /><rect x="64" y="60" width="66" height="6" rx="3" fill="#e3bf98" /><circle cx="254" cy="55" r="11" fill="#8f5522" /><path d="M254 61V49M249 54l5-5 5 5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>
  </svg>
)
const ArtUi = () => (
  <svg viewBox="0 0 320 150" aria-hidden="true">
    <circle className="art-swatch" cx="238" cy="58" r="34" fill="#6650b8" /><circle className="art-swatch second" cx="272" cy="92" r="34" fill="#b9acef" style={{ mixBlendMode: 'multiply' }} />
    <text x="54" y="112" fontSize="92" fontWeight="750" fill="#3e2d86" letterSpacing="-4">Ag</text>
    <g className="art-frame"><rect x="44" y="28" width="132" height="106" fill="none" stroke="#6650b8" strokeWidth="2.5" />
    {[[44, 28], [176, 28], [44, 134], [176, 134]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 5} y={y - 5} width="10" height="10" fill="#fff" stroke="#6650b8" strokeWidth="2.5" />)}</g>
  </svg>
)

const ART = { ux: ArtUx, po: ArtPo, ui: ArtUi }

export function TopicArt({ group }: { group: keyof typeof ART }) {
  const Art = ART[group]
  return <Art />
}
