/** n13: Wave interference — overlapping sine waves creating moiré effect */
export function DistortedChart(): React.ReactNode {
  const cx = 280, cy = 280, width = 460

  const waves: { d: string; sw: number; op: number }[] = []

  for (let w = 0; w < 10; w++) {
    const baseY = cy - 180 + w * 40
    const amplitude = 30 + w * 8
    const frequency = 0.012 + w * 0.002
    const phase = w * 0.7
    const points: string[] = []

    for (let x = cx - width / 2; x <= cx + width / 2; x += 3) {
      const t = x - (cx - width / 2)
      // Combine two sine waves for interference
      const y1 = Math.sin(t * frequency + phase) * amplitude
      const y2 = Math.sin(t * frequency * 1.7 + phase * 0.5) * (amplitude * 0.4)
      const y = baseY + y1 + y2
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }

    const opacity = 0.8 - Math.abs(w - 5) * 0.06
    const strokeWidth = 2 - Math.abs(w - 5) * 0.1
    waves.push({
      d: `M ${points.join(' L ')}`,
      sw: Math.max(strokeWidth, 1),
      op: Math.max(opacity, 0.4),
    })
  }

  return (
    <svg viewBox="0 0 560 560" className="w-full h-full">
      {waves.map((wave, i) => (
        <path key={i} d={wave.d} fill="none"
          stroke="white" strokeWidth={wave.sw} opacity={wave.op}
          strokeLinecap="round" />
      ))}
    </svg>
  )
}
