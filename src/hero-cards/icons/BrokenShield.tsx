/** n11: Munchables — icosahedron wireframe (3D polyhedron) */
export function BrokenShield(): React.ReactNode {
  const cx = 280, cy = 280, scale = 210

  // Icosahedron vertices (golden ratio based)
  const phi = (1 + Math.sqrt(5)) / 2

  const rawVerts: [number, number, number][] = [
    [-1,  phi, 0], [ 1,  phi, 0], [-1, -phi, 0], [ 1, -phi, 0],
    [0, -1,  phi], [0,  1,  phi], [0, -1, -phi], [0,  1, -phi],
    [ phi, 0, -1], [ phi, 0,  1], [-phi, 0, -1], [-phi, 0,  1],
  ]

  // Normalize to unit sphere
  const len = Math.sqrt(1 + phi * phi)
  const verts = rawVerts.map(([x, y, z]) => [x / len, y / len, z / len])

  // Rotation for better viewing angle
  const rotX = 0.4
  const rotY = 0.6
  const project = (
    v: number[],
  ): [number, number] => {
    // Rotate around X
    let [x, y, z] = v
    let y1 = y * Math.cos(rotX) - z * Math.sin(rotX)
    let z1 = y * Math.sin(rotX) + z * Math.cos(rotX)
    // Rotate around Y
    let x2 = x * Math.cos(rotY) + z1 * Math.sin(rotY)
    let z2 = -x * Math.sin(rotY) + z1 * Math.cos(rotY)
    // Project with mild perspective
    const perspective = 3.5
    const s = perspective / (perspective + z2)
    return [cx + x2 * scale * s, cy + y1 * scale * s]
  }

  // Icosahedron faces (20 triangular faces)
  const faces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ]

  // Extract unique edges from faces
  const edgeSet = new Set<string>()
  const edges: [number, number][] = []
  for (const [a, b, c] of faces) {
    for (const [i, j] of [[a, b], [b, c], [c, a]]) {
      const key = `${Math.min(i, j)}-${Math.max(i, j)}`
      if (!edgeSet.has(key)) {
        edgeSet.add(key)
        edges.push([i, j])
      }
    }
  }

  const projected = verts.map(v => project(v))

  // Calculate depth for opacity variation
  const depths = verts.map(v => {
    let z = v[2]
    let y1 = v[1] * Math.sin(rotX) + z * Math.cos(rotX)
    let x2 = -v[0] * Math.sin(rotY) + y1 * Math.cos(rotY)
    return x2
  })

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Edges */}
      {edges.map(([i, j], idx) => {
        const [x1, y1] = projected[i]
        const [x2, y2] = projected[j]
        const avgDepth = (depths[i] + depths[j]) / 2
        const opacity = 0.25 + (avgDepth + 1) * 0.3
        const sw = 1 + (avgDepth + 1) * 0.7
        return (
          <line
            key={idx}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="white"
            strokeWidth={Math.max(0.6, sw)}
            opacity={Math.min(0.85, Math.max(0.12, opacity))}
          />
        )
      })}

      {/* Vertices */}
      {projected.map(([x, y], i) => {
        const depthOpacity = 0.3 + (depths[i] + 1) * 0.3
        return (
          <circle
            key={'v' + i}
            cx={x} cy={y}
            r={2.5 + (depths[i] + 1) * 1.5}
            fill="white"
            opacity={Math.min(0.8, Math.max(0.15, depthOpacity))}
          />
        )
      })}
    </svg>
  )
}
