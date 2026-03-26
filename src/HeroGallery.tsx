import { useState } from 'react'
import { HERO_COMPONENTS } from './heroes'

/**
 * Hero Gallery - 20ケーススタディのHero画像プレビュー
 * note.com Hero画像用 (1200x630px)
 */

const CASE_STUDIES = [
  { id: '01', title: 'Sonne Finance', subtitle: 'Empty Market Trap' },
  { id: '02', title: 'KyberSwap', subtitle: 'Protocol Ransom' },
  { id: '03', title: 'Infini', subtitle: 'Admin Privilege Breach' },
  { id: '04', title: 'Hedgey atInverseBrah', subtitle: 'Function Name Code' },
  { id: '05', title: 'Curve Finance', subtitle: 'MEV Rescue' },
  { id: '06', title: 'Penpie', subtitle: 'Planned Crime' },
  { id: '07', title: 'UwU Lend', subtitle: 'Oracle Manipulation' },
  { id: '08', title: 'Abracadabra', subtitle: 'Behavioral Analysis' },
  { id: '09', title: 'Munchables', subtitle: 'Insider Recovery' },
  { id: '10', title: 'Seneca', subtitle: 'Self-Claimed Bounty' },
  { id: '11', title: 'Prisma', subtitle: 'Contradiction' },
  { id: '12', title: '1inch', subtitle: '90% Return' },
  { id: '13', title: 'Euler', subtitle: 'Full Return' },
  { id: '14', title: 'Stake.com', subtitle: 'Lazarus Confirmed' },
  { id: '15', title: 'Radiant Capital', subtitle: 'Malware' },
  { id: '16', title: 'Orbit Chain', subtitle: 'Bridge Attack' },
  { id: '17', title: 'Poloniex', subtitle: 'Hot Wallet' },
  { id: '18', title: 'WazirX', subtitle: 'Multisig Breach' },
  { id: '19', title: 'Bybit', subtitle: '$1.5B Hack' },
  { id: '20', title: 'Pattern Analysis', subtitle: '$2.6B Map' },
]

export function HeroGallery() {
  const [selectedId, setSelectedId] = useState<string>('08')

  const SelectedHero = HERO_COMPONENTS[selectedId as keyof typeof HERO_COMPONENTS]
  const selectedCase = CASE_STUDIES.find(c => c.id === selectedId)

  return (
    <div className="min-h-screen bg-[#020202] text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Hero Image Gallery</h1>
          <p className="text-white/40 mt-2">note.com Hero画像プレビュー (1200x630px)</p>
        </div>

        {/* Grid of thumbnails */}
        <div className="grid grid-cols-5 gap-4 mb-8">
          {CASE_STUDIES.map((study) => (
            <button
              key={study.id}
              onClick={() => setSelectedId(study.id)}
              className={`p-3 text-left border transition-all ${
                selectedId === study.id
                  ? 'border-amber-500 bg-amber-500/10'
                  : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="text-[10px] text-white/30 font-mono">{study.id}</div>
              <div className="text-sm font-bold truncate">{study.title}</div>
              <div className="text-[10px] text-white/40 truncate">{study.subtitle}</div>
            </button>
          ))}
        </div>

        {/* Selected Hero Preview */}
        {SelectedHero && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  #{selectedId} {selectedCase?.title}
                </h2>
                <p className="text-white/40">{selectedCase?.subtitle}</p>
              </div>
              <div className="text-xs text-white/30 font-mono">1200 × 630px</div>
            </div>

            {/* Hero Container with scaling */}
            <div className="border border-white/10 p-4 overflow-auto">
              <div
                className="origin-top-left"
                style={{
                  transform: 'scale(0.6)',
                  transformOrigin: 'top left',
                  width: '1200px',
                }}
              >
                <SelectedHero />
              </div>
            </div>

            {/* Full size link */}
            <div className="text-xs text-white/30">
              ※ 実際のサイズは1200x630px（上記は60%縮小表示）
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HeroGallery
