/** n6: Stake.com — precision scope with crosshair, circles, and tick marks */
export function CrosshairTimer(): React.ReactNode {
  const cx = 280, cy = 280
  const outerR = 220
  const midR = 155
  const innerR = 90
  const coreR = 40
  const tickCountOuter = 72
  const tickCountMid = 36

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Outer ring */}
      <circle cx={cx} cy={cy} r={outerR}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.7" />

      {/* Middle ring */}
      <circle cx={cx} cy={cy} r={midR}
        fill="none" stroke="white" strokeWidth="1.5" opacity="0.5" />

      {/* Inner ring */}
      <circle cx={cx} cy={cy} r={innerR}
        fill="none" stroke="white" strokeWidth="1.2" opacity="0.6" />

      {/* Core ring */}
      <circle cx={cx} cy={cy} r={coreR}
        fill="none" stroke="white" strokeWidth="1" opacity="0.4" />

      {/* Main crosshair — vertical */}
      <line x1={cx} y1={cy - outerR - 10} x2={cx} y2={cy - coreR - 8}
        stroke="white" strokeWidth="2" opacity="0.75" />
      <line x1={cx} y1={cy + coreR + 8} x2={cx} y2={cy + outerR + 10}
        stroke="white" strokeWidth="2" opacity="0.75" />

      {/* Main crosshair — horizontal */}
      <line x1={cx - outerR - 10} y1={cy} x2={cx - coreR - 8} y2={cy}
        stroke="white" strokeWidth="2" opacity="0.75" />
      <line x1={cx + coreR + 8} y1={cy} x2={cx + outerR + 10} y2={cy}
        stroke="white" strokeWidth="2" opacity="0.75" />

      {/* Outer tick marks */}
      {Array.from({ length: tickCountOuter }, (_, i) => {
        const angle = (i * 2 * Math.PI) / tickCountOuter
        const isMajor = i % 18 === 0
        const isMid = i % 6 === 0
        const outerPt = outerR
        const innerPt = isMajor ? outerR - 18 : isMid ? outerR - 12 : outerR - 7
        return (
          <line
            key={'ot' + i}
            x1={cx + innerPt * Math.cos(angle)}
            y1={cy + innerPt * Math.sin(angle)}
            x2={cx + outerPt * Math.cos(angle)}
            y2={cy + outerPt * Math.sin(angle)}
            stroke="white"
            strokeWidth={isMajor ? 2 : isMid ? 1.2 : 0.6}
            opacity={isMajor ? 0.7 : isMid ? 0.4 : 0.2}
          />
        )
      })}

      {/* Middle ring tick marks */}
      {Array.from({ length: tickCountMid }, (_, i) => {
        const angle = (i * 2 * Math.PI) / tickCountMid
        const isMajor = i % 9 === 0
        return (
          <line
            key={'mt' + i}
            x1={cx + (midR - (isMajor ? 10 : 6)) * Math.cos(angle)}
            y1={cy + (midR - (isMajor ? 10 : 6)) * Math.sin(angle)}
            x2={cx + midR * Math.cos(angle)}
            y2={cy + midR * Math.sin(angle)}
            stroke="white"
            strokeWidth={isMajor ? 1.2 : 0.6}
            opacity={isMajor ? 0.45 : 0.2}
          />
        )
      })}

      {/* Short crosshair stubs inside core */}
      <line x1={cx - 15} y1={cy} x2={cx + 15} y2={cy}
        stroke="white" strokeWidth="1" opacity="0.5" />
      <line x1={cx} y1={cy - 15} x2={cx} y2={cy + 15}
        stroke="white" strokeWidth="1" opacity="0.5" />

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="4" fill="white" opacity="0.7" />
    </svg>
  )
}
