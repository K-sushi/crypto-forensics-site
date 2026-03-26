/** n3: Poloniex — targeting reticle with 3 concentric circles and crosshairs */
export function TripleArrow(): React.ReactNode {
  const cx = 280, cy = 280

  const radii = [200, 140, 80]
  const tickCount = 48

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* 3 concentric circles */}
      {radii.map((r, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke="white"
          strokeWidth={i === 0 ? 2.5 : i === 1 ? 2 : 1.5}
          opacity={i === 0 ? 0.7 : i === 1 ? 0.55 : 0.8}
        />
      ))}

      {/* Main crosshair lines — full span */}
      <line x1={cx} y1={cy - 220} x2={cx} y2={cy - 85}
        stroke="white" strokeWidth="2" opacity="0.7" />
      <line x1={cx} y1={cy + 85} x2={cx} y2={cy + 220}
        stroke="white" strokeWidth="2" opacity="0.7" />
      <line x1={cx - 220} y1={cy} x2={cx - 85} y2={cy}
        stroke="white" strokeWidth="2" opacity="0.7" />
      <line x1={cx + 85} y1={cy} x2={cx + 220} y2={cy}
        stroke="white" strokeWidth="2" opacity="0.7" />

      {/* Crosshair gaps near center for clarity */}
      <line x1={cx} y1={cy - 75} x2={cx} y2={cy - 20}
        stroke="white" strokeWidth="1.2" opacity="0.5" />
      <line x1={cx} y1={cy + 20} x2={cx} y2={cy + 75}
        stroke="white" strokeWidth="1.2" opacity="0.5" />
      <line x1={cx - 75} y1={cy} x2={cx - 20} y2={cy}
        stroke="white" strokeWidth="1.2" opacity="0.5" />
      <line x1={cx + 20} y1={cy} x2={cx + 75} y2={cy}
        stroke="white" strokeWidth="1.2" opacity="0.5" />

      {/* Tick marks on outermost circle */}
      {Array.from({ length: tickCount }, (_, i) => {
        const angle = (i * 2 * Math.PI) / tickCount
        const isMajor = i % 12 === 0
        const isMinor = i % 4 === 0
        const innerR = isMajor ? 185 : isMinor ? 190 : 195
        return (
          <line
            key={i}
            x1={cx + innerR * Math.cos(angle)}
            y1={cy + innerR * Math.sin(angle)}
            x2={cx + 200 * Math.cos(angle)}
            y2={cy + 200 * Math.sin(angle)}
            stroke="white"
            strokeWidth={isMajor ? 1.5 : isMinor ? 1 : 0.6}
            opacity={isMajor ? 0.6 : isMinor ? 0.4 : 0.2}
          />
        )
      })}

      {/* Diagonal crosshair lines */}
      {[45, 135, 225, 315].map(deg => {
        const rad = (deg * Math.PI) / 180
        return (
          <line
            key={deg}
            x1={cx + 90 * Math.cos(rad)}
            y1={cy + 90 * Math.sin(rad)}
            x2={cx + 195 * Math.cos(rad)}
            y2={cy + 195 * Math.sin(rad)}
            stroke="white"
            strokeWidth="0.8"
            opacity="0.2"
          />
        )
      })}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="5" fill="white" opacity="0.7" />
    </svg>
  )
}
