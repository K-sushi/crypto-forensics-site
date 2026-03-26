/** n17: Nested polygons — triangle inside square inside pentagon inside hexagon inside circle */
export function AbandonedKey(): React.ReactNode {
  const cx = 280, cy = 280

  const polygon = (sides: number, radius: number): string => {
    const points: string[] = []
    const angleOffset = -Math.PI / 2 // Start from top
    for (let i = 0; i < sides; i++) {
      const angle = angleOffset + (i * 2 * Math.PI) / sides
      const x = cx + radius * Math.cos(angle)
      const y = cy + radius * Math.sin(angle)
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return points.join(' ')
  }

  // From outermost to innermost
  const shapes: { sides: number; radius: number; sw: number; op: number }[] = [
    { sides: 0, radius: 230, sw: 2.5, op: 0.85 },   // circle (special case)
    { sides: 6, radius: 195, sw: 2.2, op: 0.75 },    // hexagon
    { sides: 5, radius: 160, sw: 2, op: 0.65 },       // pentagon
    { sides: 4, radius: 125, sw: 1.8, op: 0.55 },     // square
    { sides: 3, radius: 90, sw: 1.5, op: 0.45 },      // triangle
  ]

  // Connecting lines from vertices of inner shapes to midpoints of outer shapes
  const connectors: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let s = 1; s < shapes.length; s++) {
    const inner = shapes[s]
    const outer = shapes[s - 1]
    if (inner.sides === 0 || outer.sides === 0) continue
    // Connect top vertex of inner to top vertex of outer
    const innerAngle = -Math.PI / 2
    const outerAngle = -Math.PI / 2
    connectors.push({
      x1: cx + inner.radius * Math.cos(innerAngle),
      y1: cy + inner.radius * Math.sin(innerAngle),
      x2: cx + outer.radius * Math.cos(outerAngle),
      y2: cy + outer.radius * Math.sin(outerAngle),
    })
  }

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Outermost circle */}
      <circle cx={cx} cy={cy} r={shapes[0].radius}
        fill="none" stroke="white"
        strokeWidth={shapes[0].sw} opacity={shapes[0].op} />

      {/* Polygons */}
      {shapes.filter(s => s.sides > 0).map((s, i) => (
        <polygon key={i} points={polygon(s.sides, s.radius)}
          fill="none" stroke="white"
          strokeWidth={s.sw} opacity={s.op}
          strokeLinejoin="round" />
      ))}

      {/* Subtle connecting lines between aligned vertices */}
      {connectors.map((c, i) => (
        <line key={'c' + i} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
          stroke="white" strokeWidth="0.8" opacity="0.2" />
      ))}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="6" fill="white" opacity="0.5" />
    </svg>
  )
}
