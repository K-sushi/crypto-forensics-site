/** n5: Radiant — concentric eccentric circles creating tunnel/vortex effect */
export function PoisonDoc(): React.ReactNode {
  const cx = 280, cy = 280
  const ringCount = 14

  // Each ring is offset slightly from center, creating vortex
  const rings = Array.from({ length: ringCount }, (_, i) => {
    const t = i / (ringCount - 1)
    const radius = 30 + (220 - 30) * t
    // Offset increases for outer rings, spiraling
    const spiralAngle = i * 0.45
    const offsetMagnitude = i * 3.5
    const offsetX = offsetMagnitude * Math.cos(spiralAngle)
    const offsetY = offsetMagnitude * Math.sin(spiralAngle)
    return {
      cx: cx + offsetX,
      cy: cy + offsetY,
      r: radius,
      opacity: 0.15 + (1 - t) * 0.65,
      strokeWidth: 0.8 + (1 - t) * 1.7,
    }
  })

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Eccentric concentric rings — outer to inner */}
      {[...rings].reverse().map((ring, i) => (
        <circle
          key={i}
          cx={ring.cx}
          cy={ring.cy}
          r={ring.r}
          fill="none"
          stroke="white"
          strokeWidth={ring.strokeWidth}
          opacity={ring.opacity}
        />
      ))}

      {/* Core accent */}
      <circle cx={cx} cy={cy} r="8" fill="white" opacity="0.5" />
    </svg>
  )
}
