/** n7: Euler — 大型ワイヤーフレーム球体 */
export function ReturnArc(): React.ReactNode {
  const cx = 280, cy = 280, r = 220

  // Longitude arcs
  const longitudes = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 15) * Math.PI / 180
    const points: string[] = []
    for (let t = 0; t <= 180; t += 3) {
      const theta = (t * Math.PI) / 180
      const x = cx + r * Math.sin(theta) * Math.cos(angle)
      const y = cy - r * Math.cos(theta)
      points.push(`${x},${y}`)
    }
    return points.join(' ')
  })

  // Latitude ellipses
  const latitudes = Array.from({ length: 9 }, (_, i) => {
    const phi = ((i + 1) * 18) * Math.PI / 180
    return { rx: r * Math.sin(phi), cy: cy - r * Math.cos(phi) }
  })

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Outer circle */}
      <circle cx={cx} cy={cy} r={r}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.8" />

      {/* Longitude arcs */}
      {longitudes.map((pts, i) => (
        <polyline key={'lo' + i} points={pts}
          fill="none" stroke="white" strokeWidth="1" opacity="0.35" />
      ))}

      {/* Latitude ellipses */}
      {latitudes.map((l, i) => (
        <ellipse key={'la' + i} cx={cx} cy={l.cy} rx={l.rx} ry={l.rx * 0.28}
          fill="none" stroke="white" strokeWidth={i === 4 ? 1.5 : 0.8} opacity={i === 4 ? 0.5 : 0.2} />
      ))}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="5" fill="white" opacity="0.5" />
    </svg>
  )
}
