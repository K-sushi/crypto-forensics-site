/** n2: WazirX — hexagonal grid with 3 prominent connected hexagons */
export function FakeMultisig(): React.ReactNode {
  const cx = 280, cy = 280
  const hexR = 52
  const gridSpacing = 48

  const hexPoints = (hx: number, hy: number, r: number): string =>
    Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 6
      return `${hx + r * Math.cos(angle)},${hy + r * Math.sin(angle)}`
    }).join(' ')

  // Generate honeycomb grid positions
  const cells: { x: number; y: number; dist: number }[] = []
  for (let row = -5; row <= 5; row++) {
    for (let col = -4; col <= 4; col++) {
      const x = cx + col * gridSpacing * 1.73
        + (row % 2 !== 0 ? gridSpacing * 0.866 : 0)
      const y = cy + row * gridSpacing * 1.5
      const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)
      if (dist < 240) {
        cells.push({ x, y, dist })
      }
    }
  }

  // 3 prominent hexagon positions (triangle arrangement)
  const prominent = [
    { x: cx, y: cy - 90 },
    { x: cx - 78, y: cy + 45 },
    { x: cx + 78, y: cy + 45 },
  ]

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Background honeycomb grid */}
      {cells.map((c, i) => {
        const fade = 1 - c.dist / 260
        return (
          <polygon
            key={i}
            points={hexPoints(c.x, c.y, hexR * 0.42)}
            fill="none"
            stroke="white"
            strokeWidth="0.8"
            opacity={Math.max(0.06, fade * 0.2)}
          />
        )
      })}

      {/* Connection lines between 3 prominent hexagons */}
      {prominent.map((p, i) => {
        const next = prominent[(i + 1) % 3]
        return (
          <line
            key={'conn' + i}
            x1={p.x} y1={p.y}
            x2={next.x} y2={next.y}
            stroke="white"
            strokeWidth="2"
            opacity="0.5"
          />
        )
      })}

      {/* Inner triangle connecting lines */}
      <polygon
        points={prominent.map(p => `${p.x},${p.y}`).join(' ')}
        fill="none"
        stroke="white"
        strokeWidth="1"
        opacity="0.15"
      />

      {/* 3 prominent hexagons */}
      {prominent.map((p, i) => (
        <g key={'hex' + i}>
          <polygon
            points={hexPoints(p.x, p.y, hexR)}
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            opacity="0.8"
          />
          <polygon
            points={hexPoints(p.x, p.y, hexR * 0.65)}
            fill="none"
            stroke="white"
            strokeWidth="1.2"
            opacity="0.35"
          />
          <circle
            cx={p.x} cy={p.y} r="6"
            fill="white" opacity="0.5"
          />
        </g>
      ))}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="4" fill="white" opacity="0.3" />
    </svg>
  )
}
