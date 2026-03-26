/** n1: Bybit — 大型アイソメトリックキューブ + 内部ネスト構造 */
export function DoubleLayer(): React.ReactNode {
  const cx = 280, cy = 260
  const s = 140

  const iso = (x: number, y: number, z: number): [number, number] => [
    cx + (x - y) * 0.866 * s / 50,
    cy + (x + y) * 0.5 * s / 50 - z * s / 50,
  ]

  const face = (pts: [number, number, number][]): string =>
    pts.map(p => iso(...p).join(',')).join(' ')

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {/* Outer cube */}
      <polygon points={face([[0,0,0],[50,0,0],[50,50,0],[0,50,0]])}
        fill="none" stroke="white" strokeWidth="2" opacity="0.7" />
      <polygon points={face([[0,0,50],[50,0,50],[50,50,50],[0,50,50]])}
        fill="none" stroke="white" strokeWidth="2" opacity="0.7" />
      {[[0,0],[50,0],[50,50],[0,50]].map(([x,y], i) => {
        const [x1,y1] = iso(x,y,0)
        const [x2,y2] = iso(x,y,50)
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="2" opacity="0.7" />
      })}

      {/* Middle cube */}
      <polygon points={face([[10,10,10],[40,10,10],[40,40,10],[10,40,10]])}
        fill="none" stroke="white" strokeWidth="1.2" opacity="0.35" />
      <polygon points={face([[10,10,40],[40,10,40],[40,40,40],[10,40,40]])}
        fill="none" stroke="white" strokeWidth="1.2" opacity="0.35" />
      {[[10,10],[40,10],[40,40],[10,40]].map(([x,y], i) => {
        const [x1,y1] = iso(x,y,10)
        const [x2,y2] = iso(x,y,40)
        return <line key={'m'+i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="1.2" opacity="0.35" />
      })}

      {/* Inner core cube */}
      <polygon points={face([[18,18,18],[32,18,18],[32,32,18],[18,32,18]])}
        fill="none" stroke="white" strokeWidth="0.8" opacity="0.18" />
      <polygon points={face([[18,18,32],[32,18,32],[32,32,32],[18,32,32]])}
        fill="none" stroke="white" strokeWidth="0.8" opacity="0.18" />
      {[[18,18],[32,18],[32,32],[18,32]].map(([x,y], i) => {
        const [x1,y1] = iso(x,y,18)
        const [x2,y2] = iso(x,y,32)
        return <line key={'c'+i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="0.8" opacity="0.18" />
      })}

      {/* Diagonal cross lines through center */}
      {(() => {
        const [a1, b1] = iso(0, 0, 25)
        const [a2, b2] = iso(50, 50, 25)
        const [a3, b3] = iso(50, 0, 25)
        const [a4, b4] = iso(0, 50, 25)
        return (
          <>
            <line x1={a1} y1={b1} x2={a2} y2={b2} stroke="white" strokeWidth="0.5" opacity="0.1" />
            <line x1={a3} y1={b3} x2={a4} y2={b4} stroke="white" strokeWidth="0.5" opacity="0.1" />
          </>
        )
      })()}
    </svg>
  )
}
