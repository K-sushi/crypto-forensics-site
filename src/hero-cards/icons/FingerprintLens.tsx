/** n12: Fingerprint whorl — concentric curved arcs spiraling inward */
export function FingerprintLens(): React.ReactNode {
  const cx = 280, cy = 280

  // Generate fingerprint whorl arcs — asymmetric curves that spiral inward
  const arcs: { d: string; sw: number; op: number }[] = []

  for (let i = 0; i < 18; i++) {
    const scale = 1 - i * 0.048
    const rx = 220 * scale
    const ry = 200 * scale
    // Alternate offset to create whorl asymmetry
    const offsetX = Math.sin(i * 0.4) * (15 + i * 2)
    const offsetY = Math.cos(i * 0.3) * (10 + i * 1.5)
    const acx = cx + offsetX
    const acy = cy + offsetY

    // Each arc is about 200 degrees of an ellipse
    const startAngle = -110 + i * 8
    const endAngle = startAngle + 200 - i * 3
    const points: string[] = []

    for (let a = startAngle; a <= endAngle; a += 4) {
      const rad = (a * Math.PI) / 180
      const x = acx + rx * Math.cos(rad)
      const y = acy + ry * Math.sin(rad)
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }

    const opacity = 0.85 - i * 0.025
    const strokeWidth = 2.5 - i * 0.08
    arcs.push({ d: `M ${points.join(' L ')}`, sw: Math.max(strokeWidth, 0.8), op: Math.max(opacity, 0.3) })
  }

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {arcs.map((arc, i) => (
        <path key={i} d={arc.d} fill="none"
          stroke="white" strokeWidth={arc.sw} opacity={arc.op}
          strokeLinecap="round" />
      ))}
      {/* Central whorl core — tight spiral */}
      <circle cx={cx + 5} cy={cy + 3} r="12" fill="none"
        stroke="white" strokeWidth="1.5" opacity="0.7" />
      <circle cx={cx + 5} cy={cy + 3} r="5" fill="white" opacity="0.4" />
    </svg>
  )
}
