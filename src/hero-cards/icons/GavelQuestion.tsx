/** n10: Seneca — radial sunburst / polar grid pattern */
export function GavelQuestion(): React.ReactNode {
  const cx = 280, cy = 280
  const ringCount = 7
  const radialCount = 24
  const maxR = 230

  const rings = Array.from({ length: ringCount }, (_, i) => {
    const t = (i + 1) / ringCount
    return {
      r: maxR * t,
      opacity: 0.2 + t * 0.5,
      strokeWidth: i === ringCount - 1 ? 2.5 : 0.8 + t * 0.7,
    }
  })

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Concentric rings */}
      {rings.map((ring, i) => (
        <circle
          key={'ring' + i}
          cx={cx} cy={cy} r={ring.r}
          fill="none"
          stroke="white"
          strokeWidth={ring.strokeWidth}
          opacity={ring.opacity}
        />
      ))}

      {/* Radial divider lines */}
      {Array.from({ length: radialCount }, (_, i) => {
        const angle = (i * 2 * Math.PI) / radialCount
        const isMajor = i % 6 === 0
        const isMid = i % 3 === 0
        return (
          <line
            key={'rad' + i}
            x1={cx + 25 * Math.cos(angle)}
            y1={cy + 25 * Math.sin(angle)}
            x2={cx + maxR * Math.cos(angle)}
            y2={cy + maxR * Math.sin(angle)}
            stroke="white"
            strokeWidth={isMajor ? 2 : isMid ? 1.2 : 0.6}
            opacity={isMajor ? 0.65 : isMid ? 0.35 : 0.15}
          />
        )
      })}

      {/* Additional fine radials between major ones */}
      {Array.from({ length: radialCount * 2 }, (_, i) => {
        if (i % 2 === 0) return null
        const angle = (i * Math.PI) / radialCount
        return (
          <line
            key={'frad' + i}
            x1={cx + (maxR * 0.5) * Math.cos(angle)}
            y1={cy + (maxR * 0.5) * Math.sin(angle)}
            x2={cx + maxR * Math.cos(angle)}
            y2={cy + maxR * Math.sin(angle)}
            stroke="white"
            strokeWidth="0.4"
            opacity="0.08"
          />
        )
      })}

      {/* Center accent */}
      <circle cx={cx} cy={cy} r="20"
        fill="none" stroke="white" strokeWidth="1.5" opacity="0.5" />
      <circle cx={cx} cy={cy} r="5"
        fill="white" opacity="0.6" />
    </svg>
  )
}
