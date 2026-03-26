/** n16: Penrose triangle — impossible object optical illusion wireframe */
export function CodeFingerprint(): React.ReactNode {
  const cx = 280, cy = 290
  const size = 200

  // Penrose triangle: three beams that connect in an impossible way
  // Each beam is rendered as a thick parallelogram strip
  const h = size * Math.sqrt(3) / 2
  const w = 42  // beam width

  // Triangle vertices (pointing up)
  const topX = cx, topY = cy - h * 0.62
  const blX = cx - size * 0.55, blY = cy + h * 0.38
  const brX = cx + size * 0.55, brY = cy + h * 0.38

  // Beam offset for thickness
  const dx = w * 0.5
  const dy = w * 0.29

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Beam 1: top-left to bottom-left (left side) */}
      <polygon
        points={`
          ${topX - dx},${topY + dy}
          ${topX + dx},${topY - dy}
          ${blX + dx * 2.2},${blY - dy}
          ${blX},${blY + dy}
        `}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.8"
        strokeLinejoin="round"
      />

      {/* Beam 2: bottom-left to bottom-right (bottom side) */}
      <polygon
        points={`
          ${blX + dx * 0.3},${blY - dy * 2}
          ${blX - dx * 0.3},${blY + dy * 2}
          ${brX - dx * 0.3},${brY + dy * 2}
          ${brX + dx * 0.3},${brY - dy * 2}
        `}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.8"
        strokeLinejoin="round"
      />

      {/* Beam 3: bottom-right to top (right side) */}
      <polygon
        points={`
          ${brX + dx},${brY - dy}
          ${brX - dx},${brY + dy}
          ${topX - dx * 2.2},${topY + dy}
          ${topX},${topY - dy}
        `}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.8"
        strokeLinejoin="round"
      />

      {/* Inner edges to create the impossible illusion */}
      {/* Left inner edge */}
      <line x1={topX - dx * 0.3} y1={topY + dy * 3.5}
        x2={blX + dx * 1.5} y2={blY - dy * 1.5}
        stroke="white" strokeWidth="1.2" opacity="0.5" />

      {/* Bottom inner edge */}
      <line x1={blX + dx * 1.8} y1={blY - dy * 0.2}
        x2={brX - dx * 1.8} y2={brY - dy * 0.2}
        stroke="white" strokeWidth="1.2" opacity="0.5" />

      {/* Right inner edge */}
      <line x1={brX - dx * 1.5} y1={brY - dy * 1.5}
        x2={topX + dx * 0.3} y2={topY + dy * 3.5}
        stroke="white" strokeWidth="1.2" opacity="0.5" />

      {/* Corner overlap illusion details */}
      {/* Top corner: right beam passes over left beam */}
      <line x1={topX + dx * 0.8} y1={topY}
        x2={topX - dx * 1.2} y2={topY + dy * 4}
        stroke="white" strokeWidth="0.8" opacity="0.35" />

      {/* Bottom-left corner: left beam passes over bottom beam */}
      <line x1={blX + dx * 0.5} y1={blY + dy * 1.2}
        x2={blX + dx * 2.5} y2={blY - dy * 1.8}
        stroke="white" strokeWidth="0.8" opacity="0.35" />

      {/* Bottom-right corner: bottom beam passes over right beam */}
      <line x1={brX - dx * 0.5} y1={brY + dy * 1.2}
        x2={brX - dx * 2.5} y2={brY - dy * 1.8}
        stroke="white" strokeWidth="0.8" opacity="0.35" />
    </svg>
  )
}
