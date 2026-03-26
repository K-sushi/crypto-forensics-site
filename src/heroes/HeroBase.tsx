import { type ReactNode } from 'react'

/* ═══════════════════════════════════════════════════════════════════════════
   HeroBase - note.com Hero画像用共通レイアウト
   1200x630px | 3色制限 | 静的レンダリング対応
════════════════════════════════════════════════════════════════════════════ */

interface HeroBaseProps {
  id: string
  title: string
  tag?: string
  subtitle?: string
  children: ReactNode
  variant?: 'red' | 'amber' | 'neutral'
}

export function HeroBase({
  id,
  title,
  tag,
  subtitle,
  children,
  variant = 'red',
}: HeroBaseProps) {
  const accentColor = variant === 'red' ? '#DC2626' : variant === 'amber' ? '#D97706' : '#FFFFFF'

  return (
    <div
      className="relative w-[1200px] h-[630px] overflow-hidden"
      style={{
        backgroundColor: '#020202',
        fontFamily: '"Geist Mono", "Noto Sans JP", monospace',
      }}
    >
      {/* Background Visual Layer */}
      <div className="absolute inset-0 z-0">
        {children}
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-start p-8">
        <div>
          <div className="text-[10px] tracking-[0.5em] text-white/30 uppercase font-bold">
            CRYPTO_FORENSICS
          </div>
          <div
            className="text-3xl font-black tracking-tighter mt-2"
            style={{ borderLeft: `4px solid ${accentColor}`, paddingLeft: '16px' }}
          >
            <span className="text-white">{title.split(' ')[0]}</span>
            {title.split(' ').slice(1).length > 0 && (
              <span className="text-white/20 ml-2">{title.split(' ').slice(1).join(' ')}</span>
            )}
          </div>
        </div>

        <div className="flex items-start gap-6">
          {tag && (
            <div
              className="px-4 py-2 text-[10px] tracking-[0.3em] font-bold uppercase"
              style={{ border: `1px solid ${accentColor}`, color: accentColor }}
            >
              {tag}
            </div>
          )}
          <div className="text-6xl font-black text-white/10 leading-none">
            {id.padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Bottom Info */}
      {subtitle && (
        <div className="absolute bottom-0 left-0 right-0 z-20 p-8 bg-gradient-to-t from-[#020202] via-[#020202]/80 to-transparent">
          <div className="flex items-center gap-6">
            <div className="h-px flex-grow bg-white/10" />
            <div className="text-xs text-white/40 tracking-[0.3em] uppercase">
              {subtitle}
            </div>
            <div className="h-px flex-grow bg-white/10" />
          </div>
        </div>
      )}

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-white/10" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-white/10" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l border-b border-white/10" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-white/10" />

      {/* Grid Texture */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   Reusable Visual Elements
════════════════════════════════════════════════════════════════════════════ */

export function EmptyState({ text = 'EMPTY', size = 200 }: { text?: string; size?: number }) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div
        className="absolute inset-0 border border-dashed border-white/20"
        style={{ margin: '20px' }}
      />
      <div
        className="text-red-500 font-black tracking-tighter select-none"
        style={{ fontSize: size * 0.2, opacity: 0.15 }}
      >
        {text}
      </div>
    </div>
  )
}

export function WarningBadge({ children, variant = 'red' }: { children: ReactNode; variant?: 'red' | 'amber' }) {
  const color = variant === 'red' ? '#DC2626' : '#D97706'
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold tracking-[0.2em]"
      style={{
        backgroundColor: `${color}15`,
        border: `1px solid ${color}`,
        color,
      }}
    >
      {children}
    </div>
  )
}

export function CodeBlock({ children }: { children: string }) {
  return (
    <div className="bg-white/[0.02] border border-white/5 p-4 font-mono text-xs text-white/60">
      {children}
    </div>
  )
}

export function PercentBar({ value, color = 'amber' }: { value: number; color?: 'red' | 'amber' | 'white' }) {
  const colorMap = {
    red: '#DC2626',
    amber: '#D97706',
    white: 'rgba(255,255,255,0.3)',
  }
  return (
    <div className="w-full h-2 bg-white/5 rounded-sm overflow-hidden">
      <div
        className="h-full rounded-sm"
        style={{ width: `${value}%`, backgroundColor: colorMap[color] }}
      />
    </div>
  )
}

export function LargeNumber({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-6xl font-black text-white tracking-tighter">{value}</div>
      <div className="text-[10px] text-white/40 tracking-[0.3em] uppercase mt-2">{label}</div>
    </div>
  )
}

export function TimelineItem({ time, event, highlight = false }: { time: string; event: string; highlight?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-2 h-2 rounded-full bg-white/30" />
      <div className="text-xs text-white/40 w-24">{time}</div>
      <div className={`text-xs ${highlight ? 'text-red-400 font-bold' : 'text-white/60'}`}>
        {event}
      </div>
    </div>
  )
}

export function ConnectionLine({ from, to, color = '#DC2626' }: { from: [number, number]; to: [number, number]; color?: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke={color}
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.4"
      />
    </svg>
  )
}

export function GridBox({ x, y, w, h, label, highlight = false }: {
  x: number; y: number; w: number; h: number; label?: string; highlight?: boolean
}) {
  return (
    <div
      className="absolute flex items-center justify-center text-[10px] font-mono"
      style={{
        left: x,
        top: y,
        width: w,
        height: h,
        border: `1px solid ${highlight ? '#DC2626' : 'rgba(255,255,255,0.1)'}`,
        backgroundColor: highlight ? 'rgba(220,38,38,0.1)' : 'rgba(255,255,255,0.02)',
        color: highlight ? '#DC2626' : 'rgba(255,255,255,0.4)',
      }}
    >
      {label}
    </div>
  )
}
