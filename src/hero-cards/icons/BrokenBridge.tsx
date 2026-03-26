/** n4: Orbit Chain — starburst, 24 lines radiating from center */
export function BrokenBridge(): React.ReactNode {
  const cx = 280, cy = 280
  const rayCount = 24

  // Generate rays with varying lengths for organic feel
  const rays = Array.from({ length: rayCount }, (_, i) => {
    const angle = (i * 2 * Math.PI) / rayCount
    // Alternate long and short rays
    const isPrimary = i % 3 === 0
    const isSecondary = i % 3 === 1
    const length = isPrimary ? 230 : isSecondary ? 180 : 140
    const innerGap = isPrimary ? 25 : isSecondary ? 30 : 35
    return { angle, length, innerGap, isPrimary, isSecondary }
  })

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Radiating lines from center */}
      {rays.map((ray, i) => (
        <line
          key={i}
          x1={cx + ray.innerGap * Math.cos(ray.angle)}
          y1={cy + ray.innerGap * Math.sin(ray.angle)}
          x2={cx + ray.length * Math.cos(ray.angle)}
          y2={cy + ray.length * Math.sin(ray.angle)}
          stroke="white"
          strokeWidth={ray.isPrimary ? 2.5 : ray.isSecondary ? 1.5 : 0.8}
          opacity={ray.isPrimary ? 0.8 : ray.isSecondary ? 0.5 : 0.25}
          strokeLinecap="round"
        />
      ))}

      {/* Additional fine rays between main ones */}
      {Array.from({ length: 48 }, (_, i) => {
        const angle = (i * 2 * Math.PI) / 48
        // Skip if overlaps with main rays
        if (i % 2 === 0) return null
        const length = 100 + (i % 5) * 20
        return (
          <line
            key={'fine' + i}
            x1={cx + 40 * Math.cos(angle)}
            y1={cy + 40 * Math.sin(angle)}
            x2={cx + length * Math.cos(angle)}
            y2={cy + length * Math.sin(angle)}
            stroke="white"
            strokeWidth="0.5"
            opacity="0.12"
            strokeLinecap="round"
          />
        )
      })}

      {/* Center accent circles */}
      <circle cx={cx} cy={cy} r="18"
        fill="none" stroke="white" strokeWidth="1.5" opacity="0.5" />
      <circle cx={cx} cy={cy} r="8"
        fill="white" opacity="0.6" />

      {/* Outer boundary ring (faint) */}
      <circle cx={cx} cy={cy} r="230"
        fill="none" stroke="white" strokeWidth="0.8" opacity="0.12" />
    </svg>
  )
}
