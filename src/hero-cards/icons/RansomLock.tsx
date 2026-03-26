/** n18: Flower of Life — overlapping circles forming sacred geometry */
export function RansomLock(): React.ReactNode {
  const cx = 280, cy = 280, r = 80

  // Flower of Life: start with center circle, then 6 circles around it,
  // then 12 more around those, forming the classic pattern
  const circles: { x: number; y: number; radius: number; sw: number; op: number }[] = []

  // Center circle
  circles.push({ x: cx, y: cy, radius: r, sw: 2, op: 0.8 })

  // First ring: 6 circles at distance r from center
  for (let i = 0; i < 6; i++) {
    const angle = (i * 60) * Math.PI / 180
    circles.push({
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      radius: r,
      sw: 1.8,
      op: 0.7,
    })
  }

  // Second ring: 6 circles at distance 2r from center (aligned with first ring)
  for (let i = 0; i < 6; i++) {
    const angle = (i * 60) * Math.PI / 180
    circles.push({
      x: cx + 2 * r * Math.cos(angle),
      y: cy + 2 * r * Math.sin(angle),
      radius: r,
      sw: 1.2,
      op: 0.5,
    })
  }

  // Second ring intermediate: 6 circles between the first ring positions at distance sqrt(3)*r
  for (let i = 0; i < 6; i++) {
    const angle = (i * 60 + 30) * Math.PI / 180
    const dist = r * Math.sqrt(3)
    circles.push({
      x: cx + dist * Math.cos(angle),
      y: cy + dist * Math.sin(angle),
      radius: r,
      sw: 1.2,
      op: 0.5,
    })
  }

  // Outer boundary circle
  const outerR = 2 * r + r * 0.1

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Outer enclosing circle */}
      <circle cx={cx} cy={cy} r={outerR + r * 0.4}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.85" />

      {/* All Flower of Life circles */}
      {circles.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={c.radius}
          fill="none" stroke="white"
          strokeWidth={c.sw} opacity={c.op} />
      ))}
    </svg>
  )
}
