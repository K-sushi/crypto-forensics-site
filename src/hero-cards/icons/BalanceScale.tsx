/** n8: 1inch — faceted diamond/gem viewed from above */
export function BalanceScale(): React.ReactNode {
  const cx = 280, cy = 280
  const outerR = 220
  const facetCount = 8

  // Outer vertices of the diamond
  const outerPts = Array.from({ length: facetCount }, (_, i) => {
    const angle = (i * 2 * Math.PI) / facetCount - Math.PI / 2
    return {
      x: cx + outerR * Math.cos(angle),
      y: cy + outerR * Math.sin(angle),
    }
  })

  // Middle ring vertices (rotated by half-step)
  const midR = 145
  const midPts = Array.from({ length: facetCount }, (_, i) => {
    const angle = (i * 2 * Math.PI) / facetCount - Math.PI / 2
      + Math.PI / facetCount
    return {
      x: cx + midR * Math.cos(angle),
      y: cy + midR * Math.sin(angle),
    }
  })

  // Inner ring vertices
  const innerR = 80
  const innerPts = Array.from({ length: facetCount }, (_, i) => {
    const angle = (i * 2 * Math.PI) / facetCount - Math.PI / 2
    return {
      x: cx + innerR * Math.cos(angle),
      y: cy + innerR * Math.sin(angle),
    }
  })

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Outer octagon */}
      <polygon
        points={outerPts.map(p => `${p.x},${p.y}`).join(' ')}
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        opacity="0.8"
      />

      {/* Middle octagon (rotated) */}
      <polygon
        points={midPts.map(p => `${p.x},${p.y}`).join(' ')}
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        opacity="0.45"
      />

      {/* Inner octagon */}
      <polygon
        points={innerPts.map(p => `${p.x},${p.y}`).join(' ')}
        fill="none"
        stroke="white"
        strokeWidth="1.2"
        opacity="0.6"
      />

      {/* Facet lines: outer to mid */}
      {outerPts.map((op, i) => {
        const mp = midPts[i]
        return (
          <line key={'om' + i}
            x1={op.x} y1={op.y}
            x2={mp.x} y2={mp.y}
            stroke="white" strokeWidth="1" opacity="0.3" />
        )
      })}

      {/* Facet lines: outer to mid (other direction) */}
      {outerPts.map((op, i) => {
        const mp = midPts[(i + facetCount - 1) % facetCount]
        return (
          <line key={'om2' + i}
            x1={op.x} y1={op.y}
            x2={mp.x} y2={mp.y}
            stroke="white" strokeWidth="1" opacity="0.3" />
        )
      })}

      {/* Facet lines: mid to inner */}
      {midPts.map((mp, i) => {
        const ip = innerPts[i]
        return (
          <line key={'mi' + i}
            x1={mp.x} y1={mp.y}
            x2={ip.x} y2={ip.y}
            stroke="white" strokeWidth="0.8" opacity="0.25" />
        )
      })}

      {/* Facet lines: mid to inner (other direction) */}
      {midPts.map((mp, i) => {
        const ip = innerPts[(i + 1) % facetCount]
        return (
          <line key={'mi2' + i}
            x1={mp.x} y1={mp.y}
            x2={ip.x} y2={ip.y}
            stroke="white" strokeWidth="0.8" opacity="0.25" />
        )
      })}

      {/* Radial lines: inner to center */}
      {innerPts.map((ip, i) => (
        <line key={'ic' + i}
          x1={ip.x} y1={ip.y}
          x2={cx} y2={cy}
          stroke="white" strokeWidth="0.8" opacity="0.2" />
      ))}

      {/* Center accent */}
      <circle cx={cx} cy={cy} r="6" fill="white" opacity="0.5" />
    </svg>
  )
}
