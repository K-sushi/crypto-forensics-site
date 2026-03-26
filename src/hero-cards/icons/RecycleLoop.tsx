/** n19: Möbius strip — twisted loop wireframe showing continuous surface */
export function RecycleLoop(): React.ReactNode {
  const cx = 280, cy = 280
  const R = 180  // Major radius of the loop
  const w = 50   // Half-width of the strip

  // Möbius strip parametric equations with tilt for 3D effect
  const tiltX = 0.5  // tilt to show the twist

  const mobiusPoint = (t: number, s: number): [number, number] => {
    // t: angle around the loop (0..2PI)
    // s: position across the strip width (-1..1)
    const halfT = t / 2  // half-twist

    const x3 = (R + s * w * Math.cos(halfT)) * Math.cos(t)
    const y3 = (R + s * w * Math.cos(halfT)) * Math.sin(t)
    const z3 = s * w * Math.sin(halfT)

    // Rotate for perspective
    const y3r = y3 * Math.cos(tiltX) - z3 * Math.sin(tiltX)
    const z3r = y3 * Math.sin(tiltX) + z3 * Math.cos(tiltX)

    return [cx + x3, cy + y3r * 0.85 + z3r * 0.12]
  }

  // Generate edge curves (s = -1 and s = 1)
  const edgeSteps = 120
  const edge1: string[] = []
  const edge2: string[] = []

  for (let i = 0; i <= edgeSteps; i++) {
    const t = (i * 2 * Math.PI) / edgeSteps
    const [x1, y1] = mobiusPoint(t, -0.9)
    const [x2, y2] = mobiusPoint(t, 0.9)
    edge1.push(`${x1.toFixed(1)},${y1.toFixed(1)}`)
    edge2.push(`${x2.toFixed(1)},${y2.toFixed(1)}`)
  }

  // Generate cross-ribs along the strip
  const ribCount = 32
  const ribs: { x1: number; y1: number; x2: number; y2: number; op: number }[] = []

  for (let i = 0; i < ribCount; i++) {
    const t = (i * 2 * Math.PI) / ribCount
    const [x1, y1] = mobiusPoint(t, -0.9)
    const [x2, y2] = mobiusPoint(t, 0.9)

    // Opacity varies to hint at depth
    const depth = Math.sin(t) * Math.cos(tiltX) + Math.cos(t / 2) * 0.3
    const op = 0.25 + (depth + 1) * 0.2

    ribs.push({ x1, y1, x2, y2, op: Math.max(op, 0.15) })
  }

  // Generate center spine (s = 0)
  const spine: string[] = []
  for (let i = 0; i <= edgeSteps; i++) {
    const t = (i * 2 * Math.PI) / edgeSteps
    const [x, y] = mobiusPoint(t, 0)
    spine.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Cross ribs */}
      {ribs.map((rib, i) => (
        <line key={'r' + i}
          x1={rib.x1} y1={rib.y1} x2={rib.x2} y2={rib.y2}
          stroke="white" strokeWidth="0.9" opacity={rib.op} />
      ))}

      {/* Center spine */}
      <polyline points={spine.join(' ')}
        fill="none" stroke="white" strokeWidth="1" opacity="0.3" />

      {/* Edge 1 */}
      <polyline points={edge1.join(' ')}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.85" />

      {/* Edge 2 */}
      <polyline points={edge2.join(' ')}
        fill="none" stroke="white" strokeWidth="2.5" opacity="0.85" />
    </svg>
  )
}
