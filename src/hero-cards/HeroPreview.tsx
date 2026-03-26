import type { ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import { HeroCard } from './HeroCard'
import { HERO_CASES } from './hero-data'
import {
  NetworkGraph, DoubleLayer, FakeMultisig, TripleArrow,
  BrokenBridge, PoisonDoc, CrosshairTimer, ReturnArc,
  BalanceScale, DualMask, GavelQuestion, BrokenShield,
  FingerprintLens, DistortedChart, CalendarGrid, ArrowRace,
  CodeFingerprint, AbandonedKey, RansomLock, RecycleLoop,
} from './icons'

type IconComponent = () => ReactNode

const ICON_MAP: Record<number, IconComponent> = {
  0: NetworkGraph,
  1: DoubleLayer,
  2: FakeMultisig,
  3: TripleArrow,
  4: BrokenBridge,
  5: PoisonDoc,
  6: CrosshairTimer,
  7: ReturnArc,
  8: BalanceScale,
  9: DualMask,
  10: GavelQuestion,
  11: BrokenShield,
  12: FingerprintLens,
  13: DistortedChart,
  14: CalendarGrid,
  15: ArrowRace,
  16: CodeFingerprint,
  17: AbandonedKey,
  18: RansomLock,
  19: RecycleLoop,
}

function PlaceholderIcon({ id }: { id: number }): ReactNode {
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      <rect x="40" y="40" width="160" height="160" rx="4"
        fill="none" stroke="white" strokeWidth="0.5" opacity="0.1" strokeDasharray="4 4" />
      <text x="120" y="125" textAnchor="middle" fontSize="12" fill="white" opacity="0.08"
        fontFamily="monospace" fontWeight="bold">
        ICON_{String(id).padStart(2, '0')}
      </text>
    </svg>
  )
}

function getIcon(id: number): ReactNode {
  const Icon = ICON_MAP[id]
  if (Icon) return <Icon />
  return <PlaceholderIcon id={id} />
}

/** Single card view for Playwright screenshot (1280x670 viewport) */
export function HeroSingle(): ReactNode {
  const { id } = useParams<{ id: string }>()
  const caseId = Number(id ?? 0)
  const data = HERO_CASES[caseId]
  if (!data) return <div>Not found</div>
  return (
    <div style={{ width: 1280, height: 670, overflow: 'hidden' }}>
      <HeroCard data={data} icon={getIcon(data.id)} />
    </div>
  )
}

/** Grid preview of all 20 cards */
export function HeroPreview(): ReactNode {
  return (
    <div className="min-h-screen bg-black p-8">
      <h1 className="text-white font-mono text-lg mb-8 tracking-widest">
        HERO_CARD_PREVIEW — {HERO_CASES.length} CASES
      </h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {HERO_CASES.map((c) => (
          <div key={c.id} className="border border-white/5" style={{ aspectRatio: '1280/670' }}>
            <div className="w-full h-full" style={{ transform: 'scale(1)', transformOrigin: 'top left' }}>
              <HeroCard data={c} icon={getIcon(c.id)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
