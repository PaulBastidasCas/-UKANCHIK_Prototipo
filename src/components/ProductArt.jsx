// Ilustraciones vectoriales para los productos sin foto (bolsa de café,
// barra de chocolate, frasco y costal). En la versión real se reemplazan por
// fotos del negocio.

function CupMark({ x, y, s = 1, color = '#b8752f' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="1.6">
      <circle cx="0" cy="0" r="13" />
      <circle cx="0" cy="0" r="8.5" fill={color} stroke="none" />
      <path d="M13 -3h4a3 3 0 0 1 0 6h-4" />
      <path d="M0 4 C -5 0 -5 -4 -2 -4 C -1 -4 0 -3 0 -2 C 0 -3 1 -4 2 -4 C 5 -4 5 0 0 4Z" fill="#efe7db" stroke="none" />
    </g>
  )
}

function Bag({ tone, label, sub }) {
  return (
    <svg viewBox="0 0 200 220" role="img" aria-label={label}>
      <ellipse cx="100" cy="206" rx="62" ry="7" fill="#000" opacity=".35" />
      <path d="M48 38 L152 38 L160 200 L40 200 Z" fill="#171310" />
      <path d="M48 38 L152 38 L154 56 L46 56 Z" fill="#221c17" />
      <path d="M56 30 h88 l8 8 H48 Z" fill="#2b231c" />
      <rect x="54" y="80" width="92" height="96" rx="3" fill="#efe7db" />
      <rect x="54" y="80" width="92" height="8" fill={tone} />
      <CupMark x={100} y={108} s={0.9} color="#8a4e14" />
      <text x="100" y="142" textAnchor="middle" fontFamily="Marcellus, serif" fontSize="15" fill="#171310" letterSpacing="2">{label}</text>
      <text x="100" y="158" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" fill="#6b5f55" letterSpacing="2.5">{sub}</text>
      <text x="100" y="170" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.6" fill="#8a4e14" letterSpacing="1.2">ÑUKANCHIK COFFEE</text>
      <circle cx="100" cy="66" r="3" fill="none" stroke="#3a3028" strokeWidth="1.4" />
    </svg>
  )
}

function Bar({ tone, label, sub }) {
  return (
    <svg viewBox="0 0 200 220" role="img" aria-label={label}>
      <ellipse cx="100" cy="196" rx="70" ry="7" fill="#000" opacity=".35" />
      <g transform="rotate(-8 100 110)">
        <rect x="42" y="40" width="116" height="150" rx="4" fill="#3b2214" />
        {[0, 1, 2].map((r) => [0, 1].map((c) => (
          <rect key={`${r}${c}`} x={50 + c * 52} y={48 + r * 46} width="48" height="40" rx="3" fill="#4a2c1a" stroke="#2c180d" />
        )))}
        <rect x="42" y="96" width="116" height="94" rx="4" fill={tone} />
        <rect x="42" y="96" width="116" height="6" fill="#000" opacity=".18" />
        <rect x="56" y="112" width="88" height="62" rx="2" fill="#efe7db" />
        <text x="100" y="138" textAnchor="middle" fontFamily="Marcellus, serif" fontSize="20" fill="#171310">{label}</text>
        <text x="100" y="153" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" fill="#6b5f55" letterSpacing="2.5">{sub}</text>
        <text x="100" y="166" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="6" fill="#8a4e14" letterSpacing="1.6">COMERCIO JUSTO</text>
      </g>
    </svg>
  )
}

function Jar({ tone, label, sub }) {
  return (
    <svg viewBox="0 0 200 220" role="img" aria-label={label}>
      <ellipse cx="100" cy="204" rx="56" ry="7" fill="#000" opacity=".35" />
      <rect x="62" y="30" width="76" height="24" rx="4" fill="#2b231c" />
      <path d="M56 58 h88 a8 8 0 0 1 8 8 v124 a10 10 0 0 1 -10 10 H58 a10 10 0 0 1 -10 -10 V66 a8 8 0 0 1 8 -8Z" fill="#2a1a10" opacity=".95" />
      {Array.from({ length: 26 }).map((_, i) => (
        <rect key={i} x={58 + ((i * 37) % 80)} y={150 + ((i * 13) % 42)} width="9" height="6" rx="2" fill={tone} transform={`rotate(${(i * 47) % 90} ${62 + ((i * 37) % 80)} ${153 + ((i * 13) % 42)})`} opacity=".9" />
      ))}
      <rect x="60" y="84" width="80" height="58" rx="2" fill="#efe7db" />
      <text x="100" y="110" textAnchor="middle" fontFamily="Marcellus, serif" fontSize="17" fill="#171310" letterSpacing="2">{label}</text>
      <text x="100" y="126" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" fill="#8a4e14" letterSpacing="2.5">{sub}</text>
    </svg>
  )
}

function Sack({ tone, label, sub }) {
  return (
    <svg viewBox="0 0 200 220" role="img" aria-label={label}>
      <ellipse cx="100" cy="204" rx="64" ry="8" fill="#000" opacity=".35" />
      <path d="M62 52 C 50 90 40 150 46 190 Q 100 206 154 190 C 160 150 150 90 138 52 Z" fill="#c8b48e" />
      <path d="M62 52 C 75 40 125 40 138 52 C 130 60 70 60 62 52Z" fill="#b39d74" />
      {Array.from({ length: 18 }).map((_, i) => (
        <ellipse key={i} cx={74 + ((i * 29) % 52)} cy={44 + ((i * 7) % 10)} rx="4.5" ry="3.5" fill={tone} stroke="#00000022" />
      ))}
      <path d="M66 64 Q100 74 134 64" stroke="#7a6545" strokeWidth="3" fill="none" />
      <path d="M60 80 v100 M140 80 v100" stroke="#b39d74" strokeDasharray="2 5" />
      <rect x="64" y="104" width="72" height="56" rx="2" fill="#171310" />
      <text x="100" y="130" textAnchor="middle" fontFamily="Marcellus, serif" fontSize="14" fill="#efe7db" letterSpacing="1.5">{label}</text>
      <text x="100" y="146" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.5" fill="#d49a5c" letterSpacing="2.2">{sub}</text>
    </svg>
  )
}

export default function ProductArt({ art, alt }) {
  if (art.type === 'photo') return <img src={art.src} alt={alt} loading="lazy" />
  if (art.type === 'bar') return <Bar {...art} />
  if (art.type === 'jar') return <Jar {...art} />
  if (art.type === 'sack') return <Sack {...art} />
  return <Bag {...art} />
}
