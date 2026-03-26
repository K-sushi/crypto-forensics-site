import type { ReactNode } from 'react'
import type { HeroCase } from './hero-data'

interface HeroCardProps {
  data: HeroCase
  icon: ReactNode
}

export function HeroCard({ data, icon }: HeroCardProps): ReactNode {
  void data
  return (
    <div
      className="relative flex items-center justify-center overflow-hidden"
      style={{
        width: 1280,
        height: 670,
        background: '#111111',
      }}
    >
      {/* Full-bleed icon — the ONLY element. No text. */}
      <div className="relative" style={{ width: 560, height: 560 }}>
        {icon}
      </div>
    </div>
  )
}
