/** n15: Torus wireframe — 3D donut with latitude and longitude lines */
export function ArrowRace(): React.ReactNode {
  const cx = 280, cy = 280
  const R = 160  // Major radius (center of tube to center of torus)
  const r = 70   // Minor radius (tube radius)

  // Project 3D point to 2D with slight perspective
  const tiltX = 0.35  // tilt angle around X axis

  const torusPoint = (u: number, v: number): [number, number] => {
    // u = angle around the tube (0..2PI)
    // v = angle around the torus (0..2PI)
    const x3 = (R + r * Math.cos(u)) * Math.cos(v)
    const y3 = (R + r * Math.cos(u)) * Math.sin(v)
    const z3 = r * Math.sin(u)

    // Rotate around X axis for tilt
    const y3r = y3 * Math.cos(tiltX) - z3 * Math.sin(tiltX)
    const z3r = y3 * Math.sin(tiltX) + z3 * Math.cos(tiltX)

    // Simple orthographic projection
    return [cx + x3, cy + y3r + z3r * 0.15]
  }

  // Longitude lines (around the torus ring) — 16 lines
  const longitudes = Array.from({ length: 16 }, (_, i) => {
    const v = (i * Math.PI * 2) / 16
    const points: string[] = []
    for (let step = 0; step <= 48; step++) {
      const u = (step * Math.PI * 2) / 48
      const [px, py] = torusPoint(u, v)
      points.push(`${px.toFixed(1)},${py.toFixed(1)}`)
    }
    return points.join(' ')
  })

  // Latitude lines (around the tube cross-section) — 12 lines
  const latitudes = Array.from({ length: 12 }, (_, i) => {
    const u = (i * Math.PI * 2) / 12
    const points: string[] = []
    for (let step = 0; step <= 64; step++) {
      const v = (step * Math.PI * 2) / 64
      const [px, py] = torusPoint(u, v)
      points.push(`${px.toFixed(1)},${py.toFixed(1)}`)
    }
    return points.join(' ')
  })

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Latitude rings */}
      {latitudes.map((pts, i) => (
        <polyline key={'lat' + i} points={pts}
          fill="none" stroke="white"
          strokeWidth={i === 0 || i === 6 ? 1.8 : 0.9}
          opacity={i === 0 || i === 6 ? 0.7 : 0.3} />
      ))}
      {/* Longitude rings */}
      {longitudes.map((pts, i) => (
        <polyline key={'lon' + i} points={pts}
          fill="none" stroke="white"
          strokeWidth={i === 0 || i === 8 ? 1.8 : 0.9}
          opacity={i === 0 || i === 8 ? 0.7 : 0.3} />
      ))}
    </svg>
  )
}
