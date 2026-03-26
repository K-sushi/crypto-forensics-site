/** n0: 総合分析 — 大型ドットマトリクス、フルブリード */
export function NetworkGraph(): React.ReactNode {
  const rows = 14, cols = 14
  const gap = 34
  const offset = (560 - (cols - 1) * gap) / 2
  const dots: [number, number, number][] = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = offset + c * gap
      const y = offset + r * gap
      // Create a radial density pattern — brighter toward center
      const dx = c - (cols - 1) / 2
      const dy = r - (rows - 1) / 2
      const dist = Math.sqrt(dx * dx + dy * dy)
      const maxDist = Math.sqrt((cols / 2) ** 2 + (rows / 2) ** 2)
      const intensity = 1 - (dist / maxDist) * 0.7
      // Some dots are "active" (larger, full white)
      const active = (r * 3 + c * 7) % 5 === 0 || dist < 3
      const size = active ? 8 : 4
      const opacity = active ? Math.min(intensity * 1.2, 1) : intensity * 0.35
      dots.push([x, y, size])
      dots[dots.length - 1] = [x, y, size, opacity] as unknown as [number, number, number]
    }
  }

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {(dots as unknown as [number, number, number, number][]).map(([x, y, size, opacity], i) => (
        <rect
          key={i}
          x={x - size / 2} y={y - size / 2}
          width={size} height={size}
          fill="white"
          opacity={opacity}
        />
      ))}
    </svg>
  )
}
