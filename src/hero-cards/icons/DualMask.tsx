/** n9: Prisma — Venn diagram with fine grid lines inside each circle */
export function DualMask(): React.ReactNode {
  const cy = 280
  const r = 180
  const leftCx = 220
  const rightCx = 340
  const gridSpacing = 28

  // Generate clipped grid lines for a circle
  const gridLines = (
    circleCx: number,
    circleCy: number,
    circleR: number,
    isHorizontal: boolean,
  ): { x1: number; y1: number; x2: number; y2: number }[] => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = []
    const start = circleCy - circleR
    const end = circleCy + circleR

    if (isHorizontal) {
      for (
        let y = start + gridSpacing;
        y < end;
        y += gridSpacing
      ) {
        const dy = y - circleCy
        const halfChord = Math.sqrt(
          Math.max(0, circleR * circleR - dy * dy),
        )
        if (halfChord > 5) {
          lines.push({
            x1: circleCx - halfChord,
            y1: y,
            x2: circleCx + halfChord,
            y2: y,
          })
        }
      }
    } else {
      const startX = circleCx - circleR
      const endX = circleCx + circleR
      for (
        let x = startX + gridSpacing;
        x < endX;
        x += gridSpacing
      ) {
        const dx = x - circleCx
        const halfChord = Math.sqrt(
          Math.max(0, circleR * circleR - dx * dx),
        )
        if (halfChord > 5) {
          lines.push({
            x1: x,
            y1: circleCy - halfChord,
            x2: x,
            y2: circleCy + halfChord,
          })
        }
      }
    }
    return lines
  }

  const leftHLines = gridLines(leftCx, cy, r, true)
  const leftVLines = gridLines(leftCx, cy, r, false)
  const rightHLines = gridLines(rightCx, cy, r, true)
  const rightVLines = gridLines(rightCx, cy, r, false)

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Clip paths for each circle */}
      <defs>
        <clipPath id="leftClip">
          <circle cx={leftCx} cy={cy} r={r} />
        </clipPath>
        <clipPath id="rightClip">
          <circle cx={rightCx} cy={cy} r={r} />
        </clipPath>
      </defs>

      {/* Left circle grid — horizontal */}
      <g clipPath="url(#leftClip)">
        {leftHLines.map((l, i) => (
          <line key={'lh' + i}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="white" strokeWidth="0.6" opacity="0.15" />
        ))}
        {leftVLines.map((l, i) => (
          <line key={'lv' + i}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="white" strokeWidth="0.6" opacity="0.15" />
        ))}
      </g>

      {/* Right circle grid */}
      <g clipPath="url(#rightClip)">
        {rightHLines.map((l, i) => (
          <line key={'rh' + i}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="white" strokeWidth="0.6" opacity="0.15" />
        ))}
        {rightVLines.map((l, i) => (
          <line key={'rv' + i}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="white" strokeWidth="0.6" opacity="0.15" />
        ))}
      </g>

      {/* Left circle outline */}
      <circle cx={leftCx} cy={cy} r={r}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.8" />

      {/* Right circle outline */}
      <circle cx={rightCx} cy={cy} r={r}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.8" />

      {/* Overlap emphasis — brighter intersection area line */}
      {(() => {
        const d = rightCx - leftCx
        const a = (d * d) / (2 * d)
        const h = Math.sqrt(r * r - a * a)
        const ix = leftCx + a
        return (
          <>
            <line x1={ix} y1={cy - h} x2={ix} y2={cy + h}
              stroke="white" strokeWidth="1" opacity="0.35" />
            <circle cx={ix} cy={cy} r="4"
              fill="white" opacity="0.4" />
          </>
        )
      })()}
    </svg>
  )
}
