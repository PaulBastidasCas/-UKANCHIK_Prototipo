// Código visual de demostración (no es un QR escaneable real).
// En la versión real se genera con una librería de QR a partir del código de socio.

export default function QrCode({ value, size = 148 }) {
  const n = 21
  let seed = [...value].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  const finder = (x, y) => {
    const inBox = (ox, oy) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7
    for (const [ox, oy] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
      if (inBox(ox, oy)) {
        const dx = x - ox, dy = y - oy
        const ring = dx === 0 || dx === 6 || dy === 0 || dy === 6
        const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4
        return ring || core ? 1 : 0
      }
    }
    return null
  }
  const cells = []
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const f = finder(x, y)
      const on = f === null ? rand() > 0.52 : f === 1
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" />)
    }
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} width={size} height={size} className="qr" aria-label={value}>
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill="#efe7db" />
      <g fill="#0b0a09">{cells}</g>
    </svg>
  )
}
