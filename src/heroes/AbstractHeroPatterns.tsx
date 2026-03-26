import { type ReactNode } from 'react'

/* ═══════════════════════════════════════════════════════════════════════════
   AbstractHeroBase - 抽象的Hero画像用レイアウト
   1200x630px | 黒背景 | 幾何学パターン | ミニマル
════════════════════════════════════════════════════════════════════════════ */

interface AbstractHeroBaseProps {
  id: string
  title: string
  tag?: string
  children: ReactNode
  accentColor?: '#DC2626' | '#D97706' | '#FFFFFF'
}

export function AbstractHeroBase({
  id,
  title,
  tag,
  children,
  accentColor = '#DC2626',
}: AbstractHeroBaseProps) {
  return (
    <div
      className="relative w-[1200px] h-[630px] overflow-hidden"
      style={{ backgroundColor: '#000000' }}
    >
      {/* Abstract Background Layer */}
      <div className="absolute inset-0 z-0">
        {children}
      </div>

      {/* Minimal ID Badge */}
      <div className="absolute top-6 left-6 z-20">
        <div
          className="text-[10px] tracking-[0.5em] font-mono"
          style={{ color: accentColor, opacity: 0.6 }}
        >
          {id.padStart(2, '0')}
        </div>
      </div>

      {/* Bottom Title */}
      <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
        <div>
          <div className="text-2xl font-bold tracking-tight text-white">
            {title}
          </div>
          {tag && (
            <div
              className="text-[10px] tracking-[0.3em] font-mono mt-1"
              style={{ color: accentColor, opacity: 0.7 }}
            >
              {tag}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   Abstract Geometric Patterns
════════════════════════════════════════════════════════════════════════════ */

// 抽象的なグリッド
export function AbstractGrid({ color = '#DC2626', opacity = 0.15 }: { color?: string; opacity?: number }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke={color} strokeWidth="0.5" opacity={opacity} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  )
}

// 抽象的な円環
export function AbstractRings({ cx = 600, cy = 315, color = '#DC2626' }: { cx?: number; cy?: number; color?: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {[200, 160, 120, 80, 40].map((r, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={1}
          opacity={0.1 + i * 0.05}
        />
      ))}
    </svg>
  )
}

// 抽象的な六角形グリッド
export function AbstractHexGrid({ color = '#D97706' }: { color?: string }) {
  const hexPoints = (cx: number, cy: number, r: number) => {
    return Array.from({ length: 6 }).map((_, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 2
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`
    }).join(' ')
  }

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 12 }).map((_, col) => {
          const cx = 100 + col * 100 + (row % 2) * 50
          const cy = 80 + row * 85
          return (
            <polygon
              key={`${row}-${col}`}
              points={hexPoints(cx, cy, 35)}
              fill="none"
              stroke={color}
              strokeWidth="0.5"
              opacity={0.08 + Math.random() * 0.1}
            />
          )
        })
      )}
    </svg>
  )
}

// 抽象的な波形
export function AbstractWaves({ color = '#DC2626', count = 5 }: { color?: string; count?: number }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {Array.from({ length: count }).map((_, i) => (
        <path
          key={i}
          d={`M 0 ${315 + i * 30} Q 300 ${250 + i * 20 + Math.sin(i) * 50} 600 ${315 + i * 30} T 1200 ${315 + i * 30}`}
          fill="none"
          stroke={color}
          strokeWidth={1}
          opacity={0.05 + i * 0.03}
        />
      ))}
    </svg>
  )
}

// 抽象的な点線パターン
export function AbstractDots({ color = '#FFFFFF', density = 40 }: { color?: string; density?: number }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {Array.from({ length: Math.floor(630 / density) }).map((_, row) =>
        Array.from({ length: Math.floor(1200 / density) }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * density + density / 2}
            cy={row * density + density / 2}
            r={1.5}
            fill={color}
            opacity={0.08 + Math.random() * 0.08}
          />
        ))
      )}
    </svg>
  )
}

// 抽象的な対角線
export function AbstractDiagonals({ color = '#DC2626' }: { color?: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {Array.from({ length: 20 }).map((_, i) => (
        <line
          key={i}
          x1={-200 + i * 80}
          y1={0}
          x2={i * 80}
          y2={630}
          stroke={color}
          strokeWidth="0.5"
          opacity={0.03 + (i % 3) * 0.02}
        />
      ))}
    </svg>
  )
}

// 抽象的な立方体
export function AbstractCube({ x = 600, y = 315, size = 80, color = '#D97706' }: { x?: number; y?: number; size?: number; color?: string }) {
  const hs = size / 2
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {/* Top face */}
      <path
        d={`M ${x} ${y - hs} L ${x + hs} ${y - hs / 2} L ${x} ${y} L ${x - hs} ${y - hs / 2} Z`}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity={0.3}
      />
      {/* Left face */}
      <path
        d={`M ${x - hs} ${y - hs / 2} L ${x} ${y} L ${x} ${y + hs} L ${x - hs} ${y + hs / 2} Z`}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity={0.2}
      />
      {/* Right face */}
      <path
        d={`M ${x} ${y} L ${x + hs} ${y - hs / 2} L ${x + hs} ${y + hs / 2} L ${x} ${y + hs} Z`}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity={0.4}
      />
    </svg>
  )
}

// 抽象的な三角形
export function AbstractTriangles({ color = '#DC2626' }: { color?: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {Array.from({ length: 12 }).map((_, i) => {
        const cx = 100 + (i % 4) * 300
        const cy = 100 + Math.floor(i / 4) * 200
        const size = 40 + Math.random() * 60
        return (
          <polygon
            key={i}
            points={`${cx},${cy - size} ${cx + size * 0.866},${cy + size * 0.5} ${cx - size * 0.866},${cy + size * 0.5}`}
            fill="none"
            stroke={color}
            strokeWidth="0.8"
            opacity={0.05 + Math.random() * 0.15}
          />
        )
      })}
    </svg>
  )
}

// 抽象的な螺旋
export function AbstractSpiral({ cx = 600, cy = 315, color = '#D97706', turns = 3 }: { cx?: number; cy?: number; color?: string; turns?: number }) {
  const points = []
  for (let i = 0; i <= turns * 360; i += 5) {
    const r = 20 + i * 0.3
    const angle = (i * Math.PI) / 180
    points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`)
  }
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      <path
        d={`M ${points.join(' L ')}`}
        fill="none"
        stroke={color}
        strokeWidth="0.8"
        opacity={0.2}
      />
    </svg>
  )
}

// 抽象的なノイズ
export function AbstractNoise({ color = '#FFFFFF', count = 200 }: { color?: string; count?: number }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {Array.from({ length: count }).map((_, i) => (
        <rect
          key={i}
          x={Math.random() * 1200}
          y={Math.random() * 630}
          width={1 + Math.random() * 2}
          height={1 + Math.random() * 2}
          fill={color}
          opacity={Math.random() * 0.15}
        />
      ))}
    </svg>
  )
}

// 抽象的な接続線
export function AbstractConnections({ color = '#D97706', nodes = 8 }: { color?: string; nodes?: number }) {
  const points = Array.from({ length: nodes }).map(() => ({
    x: 100 + Math.random() * 1000,
    y: 100 + Math.random() * 430,
  }))

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 630">
      {/* Lines */}
      {points.map((p1, i) =>
        points.slice(i + 1).map((p2, j) => (
          <line
            key={`${i}-${j}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={color}
            strokeWidth="0.5"
            opacity={0.08}
            strokeDasharray="4 4"
          />
        ))
      )}
      {/* Nodes */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4} fill={color} opacity={0.3} />
      ))}
    </svg>
  )
}
