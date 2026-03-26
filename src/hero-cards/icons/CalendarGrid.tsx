/** n14: Dense dot grid — diagonal gradient activation pattern */
export function CalendarGrid(): React.ReactNode {
  const gridSize = 20
  const gap = 22
  const offset = (560 - (gridSize - 1) * gap) / 2
  const dots: { x: number; y: number; r: number; op: number }[] = []

  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const x = offset + col * gap
      const y = offset + row * gap

      // Diagonal activation: brightness increases from top-left to bottom-right
      const diagProgress = (row + col) / ((gridSize - 1) * 2)
      const intensity = 0.08 + diagProgress * 0.82

      // Dot size also increases with diagonal progress
      const baseR = 1.5 + diagProgress * 4.5

      // Add slight variation for visual interest
      const seed = (row * 23 + col * 13 + 7) % 11
      const variation = seed / 11
      const r = baseR * (0.85 + variation * 0.3)

      dots.push({ x, y, r, op: intensity })
    }
  }

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {dots.map((dot, i) => (
        <circle key={i} cx={dot.x} cy={dot.y} r={dot.r}
          fill="white" opacity={dot.op} />
      ))}
    </svg>
  )
}
