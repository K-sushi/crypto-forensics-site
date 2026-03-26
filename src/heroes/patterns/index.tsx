import { HeroBase } from '../HeroBase'

/* ═══════════════════════════════════════════════════════════════════════════
   20 CASE STUDY HERO COMPONENTS
   note.com Hero画像用 (1200x630px)
   3色制限: 白/グレー、赤(#DC2626)、琥珀(#D97706)
════════════════════════════════════════════════════════════════════════════ */

// ═══════════════════════════════════════════════════════════════════════════
// 01. SONNE FINANCE - Empty Market Trap
// ═══════════════════════════════════════════════════════════════════════════
export function SonneFinanceHero() {
  return (
    <HeroBase id="01" title="Sonne Finance" tag="EMPTY MARKET" subtitle="CompoundV2 Fork Vulnerability">
      {/* Grid Layout */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="w-24 h-16 border border-white/10 flex items-center justify-center text-[10px] font-mono"
              style={{
                backgroundColor: i === 7 ? 'rgba(220,38,38,0.1)' : 'rgba(255,255,255,0.02)',
                borderColor: i === 7 ? '#DC2626' : 'rgba(255,255,255,0.1)',
              }}
            >
              {i === 7 ? (
                <span className="text-red-500 font-bold">EMPTY</span>
              ) : (
                <span className="text-white/20">POOL_{(i + 1).toString().padStart(2, '0')}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Warning Frame */}
      <div
        className="absolute"
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 180,
          height: 100,
          border: '2px dashed #DC2626',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span className="text-red-500 text-[10px] tracking-[0.5em] font-bold">ERROR_0x821</span>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 02. KYBERSWAP - Protocol Ransom
// ═══════════════════════════════════════════════════════════════════════════
export function KyberSwapHero() {
  return (
    <HeroBase id="02" title="KyberSwap" tag="PROTOCOL RANSOM" subtitle="First-ever On-chain Hostage Situation">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[12vw] font-black text-white leading-none tracking-tighter opacity-90">
            HOSTAGE
          </div>
          <div className="mt-8 flex items-center justify-center gap-8">
            <div className="h-[2px] w-32 bg-red-600" />
            <div className="text-red-500 font-mono text-sm tracking-[0.8em] font-bold">RANSOM_DEMAND</div>
            <div className="h-[2px] w-32 bg-red-600" />
          </div>

          {/* Chain Icon */}
          <div className="mt-12 flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-8 h-12 rounded-full border-2 border-red-500/50"
                style={{ opacity: 1 - i * 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 03. INFINI - Admin Privilege Breach
// ═══════════════════════════════════════════════════════════════════════════
export function InfiniHero() {
  return (
    <HeroBase id="03" title="Infini" tag="ADMIN BREACH" subtitle="$49.5M — Trust Given, Trust Broken">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 400 200" className="w-[500px]">
          {/* Key Shape */}
          <path
            d="M 100 100 L 150 100 L 150 80 L 180 80 L 180 100 L 200 100 L 200 120 L 180 120 L 180 140 L 150 140 L 150 120 L 100 120 Z"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2"
            opacity="0.6"
          />

          {/* Crack */}
          <path
            d="M 160 70 L 165 100 L 155 110 L 168 130 L 160 150"
            fill="none"
            stroke="#DC2626"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Trust Text */}
          <text x="250" y="90" fill="rgba(255,255,255,0.2)" fontSize="24" fontWeight="bold" letterSpacing="0.3em">
            TRUST
          </text>
          <text x="250" y="120" fill="#DC2626" fontSize="14" letterSpacing="0.2em">
            COMPROMISED
          </text>
        </svg>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 04. HEDGEY atInverseBrah - Function Name Code
// ═══════════════════════════════════════════════════════════════════════════
export function HedgeyHero() {
  return (
    <HeroBase id="04" title="Hedgey atInverseBrah" tag="FUNCTION EXPLOIT" subtitle="3 Cases Connected by Function Name">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-12">
          {/* Case 1 */}
          <div className="text-center">
            <div className="w-32 h-32 border border-white/10 flex items-center justify-center">
              <span className="text-white/40 text-[10px] font-mono">case_01</span>
            </div>
          </div>

          {/* Connection */}
          <svg width="100" height="60" viewBox="0 0 100 60">
            <line x1="0" y1="30" x2="100" y2="30" stroke="#D97706" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="50" cy="30" r="4" fill="#D97706" />
          </svg>

          {/* Case 2 */}
          <div className="text-center">
            <div className="w-32 h-32 border border-amber-500/50 bg-amber-500/10 flex items-center justify-center">
              <span className="text-amber-500 text-[10px] font-mono">batch()</span>
            </div>
          </div>

          {/* Connection */}
          <svg width="100" height="60" viewBox="0 0 100 60">
            <line x1="0" y1="30" x2="100" y2="30" stroke="#D97706" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="50" cy="30" r="4" fill="#D97706" />
          </svg>

          {/* Case 3 */}
          <div className="text-center">
            <div className="w-32 h-32 border border-white/10 flex items-center justify-center">
              <span className="text-white/40 text-[10px] font-mono">case_03</span>
            </div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 05. CURVE FINANCE - MEV Rescue
// ═══════════════════════════════════════════════════════════════════════════
export function CurveFinanceHero() {
  return (
    <HeroBase id="05" title="Curve Finance" tag="MEV RESCUE" subtitle="$52M Saved by Front-Running" variant="amber">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[10vw] font-black italic tracking-tighter leading-none" style={{ color: '#D97706' }}>
            FRONT_RUN
          </div>
          <div className="text-[6vw] font-black text-white tracking-tighter mt-[-2vw]">
            RESCUE_OP
          </div>

          {/* Arrow */}
          <svg viewBox="0 0 100 30" className="w-32 h-8 mt-6 mx-auto">
            <path
              d="M 0 15 L 80 15 L 70 5 M 80 15 L 70 25"
              fill="none"
              stroke="#D97706"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="mt-4 text-amber-500 font-mono text-xs tracking-[0.5em]">
            WHITEHAT_MEV
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 06. PENPIE - Planned Crime
// ═══════════════════════════════════════════════════════════════════════════
export function PenpieHero() {
  return (
    <HeroBase id="06" title="Penpie" tag="PLANNED ATTACK" subtitle="6 Months of Rehearsal Discovered">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-8">
          {/* Calendar */}
          <div className="border border-white/10 p-4">
            <div className="text-[10px] text-white/40 tracking-[0.3em] mb-2">PLANNING_PHASE</div>
            <div className="grid grid-cols-6 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="w-12 h-12 border border-red-500/30 flex items-center justify-center"
                  style={{ backgroundColor: i === 5 ? 'rgba(220,38,38,0.2)' : 'transparent' }}
                >
                  <span className="text-[10px] text-red-400">{['M', 'M', 'J', 'J', 'A', 'S'][i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Evidence Tag */}
          <div className="border-l-4 border-red-500 pl-4">
            <div className="text-[10px] text-red-400 tracking-[0.3em] mb-1">EVIDENCE</div>
            <div className="text-white/60 text-sm font-mono">Test transactions</div>
            <div className="text-white/60 text-sm font-mono">6-month gap</div>
            <div className="text-white/60 text-sm font-mono">Deliberate pattern</div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 07. UWU LEND - Oracle Manipulation
// ═══════════════════════════════════════════════════════════════════════════
export function UwuLendHero() {
  return (
    <HeroBase id="07" title="UwU Lend" tag="ORACLE MANIP" subtitle="Anatomy of Price Manipulation">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 400 150" className="w-[600px]">
          {/* Price Line - Normal */}
          <path
            d="M 20 100 Q 100 90 150 95 T 250 90"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />

          {/* Price Line - Manipulated */}
          <path
            d="M 250 90 L 260 80 L 270 60 L 280 20 L 290 60 L 300 80 L 310 95"
            fill="none"
            stroke="#DC2626"
            strokeWidth="3"
          />

          {/* Manipulation Arrows */}
          <line x1="260" y1="110" x2="280" y2="30" stroke="#D97706" strokeWidth="1" strokeDasharray="4 2" />
          <circle cx="280" cy="20" r="6" fill="#DC2626" />

          {/* Labels */}
          <text x="330" y="25" fill="#DC2626" fontSize="10" fontWeight="bold">MANIPULATION</text>
          <text x="330" y="95" fill="rgba(255,255,255,0.4)" fontSize="10">NORMAL</text>
        </svg>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 08. ABRACADABRA - Behavioral Analysis
// ═══════════════════════════════════════════════════════════════════════════
export function AbracadabraHero() {
  return (
    <HeroBase id="08" title="Abracadabra" tag="BEHAVIORAL ANALYSIS" subtitle="$13M — Attacker Profile & Legal Pursuit" variant="amber">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-8 w-[900px]">
          {/* Profile Card */}
          <div className="border border-amber-500/30 bg-amber-500/5 p-6">
            <div className="text-[10px] text-amber-500 tracking-[0.3em] mb-4">ATTACKER PROFILE</div>
            <div className="space-y-2 text-xs text-white/60">
              <div className="flex justify-between">
                <span>Sophistication</span>
                <span className="text-amber-400">HIGH</span>
              </div>
              <div className="flex justify-between">
                <span>Protocol Arsenal</span>
                <span className="text-amber-400">12</span>
              </div>
              <div className="flex justify-between">
                <span>KYC Link</span>
                <span className="text-red-400 font-bold">KuCoin 17</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="border border-white/10 p-6">
            <div className="text-[10px] text-white/40 tracking-[0.3em] mb-4">TIMELINE</div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-xs text-white/60">TC Sanction Lifted</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-xs text-white/60">Attack +4 days</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30" />
                <span className="text-xs text-white/60">3-day Cleanup</span>
              </div>
            </div>
          </div>

          {/* Delta */}
          <div className="border border-red-500/30 bg-red-500/5 p-6">
            <div className="text-[10px] text-red-400 tracking-[0.3em] mb-4">DELTA ANALYSIS</div>
            <div className="text-4xl font-black text-red-400">9</div>
            <div className="text-xs text-white/40">Net-new Findings</div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 09. MUNCHABLES - Insider Recovery
// ═══════════════════════════════════════════════════════════════════════════
export function MunchablesHero() {
  return (
    <HeroBase id="09" title="Munchables" tag="INSIDER RECOVERY" subtitle="When Developers Turn">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-12">
          {/* Developer Icon */}
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-2 border-amber-500/50 flex items-center justify-center">
              <span className="text-4xl">👨‍💻</span>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-red-500 text-white text-[10px] font-bold tracking-wider">
              INSIDER
            </div>
          </div>

          {/* Arrow */}
          <svg width="80" height="40" viewBox="0 0 80 40">
            <path d="M 0 20 L 60 20 L 50 10 M 60 20 L 50 30" fill="none" stroke="#D97706" strokeWidth="2" />
          </svg>

          {/* Recovery */}
          <div className="text-center">
            <div className="text-5xl font-black text-amber-400">100%</div>
            <div className="text-xs text-white/40 tracking-[0.3em] mt-2">RECOVERED</div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 10. SENECA - Self-Claimed Bounty
// ═══════════════════════════════════════════════════════════════════════════
export function SenecaHero() {
  return (
    <HeroBase id="10" title="Seneca" tag="LEGAL QUESTION" subtitle="Self-Claimed Bounty — 20% Retention Valid?">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-16">
          {/* Bounty Split */}
          <div className="text-center">
            <div className="flex gap-1 h-32 items-end">
              <div className="w-16 bg-amber-500/80" style={{ height: '80%' }} />
              <div className="w-16 bg-red-500/60" style={{ height: '20%' }} />
            </div>
            <div className="flex gap-1 mt-2 text-[10px] text-white/40">
              <div className="w-16">Returned 80%</div>
              <div className="w-16">Kept 20%</div>
            </div>
          </div>

          {/* Scale Icon */}
          <svg viewBox="0 0 100 80" className="w-32 h-24">
            <line x1="50" y1="10" x2="50" y2="40" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <line x1="10" y1="40" x2="90" y2="40" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <circle cx="50" cy="40" r="5" fill="rgba(255,255,255,0.3)" />
            <path d="M 20 45 Q 15 70 20 75" fill="none" stroke="#D97706" strokeWidth="2" />
            <path d="M 80 45 Q 85 50 80 55" fill="none" stroke="#DC2626" strokeWidth="2" />
          </svg>

          {/* Legal Question */}
          <div className="border border-white/10 p-6 max-w-[250px]">
            <div className="text-[10px] text-white/40 tracking-[0.3em] mb-2">LEGAL QUESTION</div>
            <div className="text-sm text-white/70">Is 20% bounty retention legally justified?</div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 11. PRISMA - Contradiction
// ═══════════════════════════════════════════════════════════════════════════
export function PrismaHero() {
  return (
    <HeroBase id="11" title="Prisma" tag="CONTRADICTION" subtitle="Whitehat Claims + Tornado Cash Deposits">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-16">
          {/* Tornado Cash */}
          <div className="text-center">
            <div className="w-32 h-32 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
              <div className="text-white/20 text-[10px] tracking-[0.5em]">MIXER</div>
            </div>
            <div className="mt-4 text-xs text-white/40">Tornado Cash</div>
          </div>

          {/* Contradiction */}
          <div className="text-6xl text-amber-500 font-black">≠</div>

          {/* Whitehat */}
          <div className="text-center">
            <div className="w-32 h-32 border border-amber-500/50 flex items-center justify-center">
              <div className="text-amber-500 text-[10px] tracking-[0.5em]">WHITEHAT</div>
            </div>
            <div className="mt-4 text-xs text-white/40">Claimed</div>
          </div>
        </div>

        {/* Question Mark */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-4xl text-white/10">?</div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 12. 1INCH - 90% Return
// ═══════════════════════════════════════════════════════════════════════════
export function OneInchHero() {
  return (
    <HeroBase id="12" title="1inch" tag="BOUNTY NEGOTIATION" subtitle="90% Return — Economics of Reward" variant="amber">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-16">
          {/* Return Bar */}
          <div className="w-[300px]">
            <div className="h-8 bg-white/5 rounded-sm overflow-hidden flex">
              <div className="h-full bg-amber-500" style={{ width: '90%' }} />
              <div className="h-full bg-red-500/50" style={{ width: '10%' }} />
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-white/40">
              <span>Returned 90%</span>
              <span>Bounty 10%</span>
            </div>
          </div>

          {/* Negotiation */}
          <div className="border border-amber-500/30 p-6">
            <div className="text-[10px] text-amber-500 tracking-[0.3em] mb-2">NEGOTIATION</div>
            <div className="text-4xl font-black text-white">$NEGOTIATED</div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 13. EULER - Full Return
// ═══════════════════════════════════════════════════════════════════════════
export function EulerHero() {
  return (
    <HeroBase id="13" title="Euler" tag="FULL RETURN" subtitle="23 Days — $197M 100% Recovered" variant="amber">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[15vw] font-black text-amber-400 tracking-tighter leading-none">
            100%
          </div>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[2px] w-24 bg-amber-500" />
            <div className="text-amber-500 font-mono text-sm tracking-[0.5em]">RECOVERED</div>
            <div className="h-[2px] w-24 bg-amber-500" />
          </div>

          {/* Timeline */}
          <div className="mt-8 flex items-center gap-2 text-xs text-white/40">
            <span>Day 0</span>
            <div className="w-32 h-px bg-white/10" />
            <span className="text-amber-400">Day 23</span>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 14. STAKE.COM - Lazarus Confirmed
// ═══════════════════════════════════════════════════════════════════════════
export function StakeComHero() {
  return (
    <HeroBase id="14" title="Stake.com" tag="LAZARUS GROUP" subtitle="FBI Confirmed — Casino Platform Target">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-16">
          {/* FBI Badge */}
          <div className="border border-red-500/50 p-6">
            <div className="text-[10px] text-red-400 tracking-[0.3em] mb-2">CONFIRMED BY</div>
            <div className="text-3xl font-black text-red-400">FBI</div>
          </div>

          {/* Arrow */}
          <svg width="60" height="40" viewBox="0 0 60 40">
            <path d="M 0 20 L 40 20 L 30 10 M 40 20 L 30 30" fill="none" stroke="#DC2626" strokeWidth="2" />
          </svg>

          {/* Lazarus */}
          <div className="text-center">
            <div className="text-5xl font-black text-white tracking-tighter">LAZARUS</div>
            <div className="text-xs text-white/40 tracking-[0.5em] mt-2">NORTH KOREA</div>
            <div className="mt-4 px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] tracking-[0.3em]">
              STATE-SPONSORED
            </div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 15. RADIANT CAPITAL - Malware
// ═══════════════════════════════════════════════════════════════════════════
export function RadiantCapitalHero() {
  return (
    <HeroBase id="15" title="Radiant Capital" tag="SIG MALWARE" subtitle="Signing Device Blind Spot">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-12">
          {/* Device */}
          <div className="relative">
            <div className="w-32 h-48 border-2 border-white/20 rounded-lg flex items-center justify-center">
              <div className="text-white/20 text-[10px]">LEDGER</div>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
              ⚠
            </div>
          </div>

          {/* Malware Warning */}
          <div className="border-l-4 border-red-500 pl-6">
            <div className="text-[10px] text-red-400 tracking-[0.3em] mb-2">INFECTION</div>
            <div className="text-xl font-bold text-white">MALWARE</div>
            <div className="text-xs text-white/40 mt-2">Signature hijacked</div>
            <div className="text-xs text-white/40">Device compromised</div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 16. ORBIT CHAIN - Bridge Attack
// ═══════════════════════════════════════════════════════════════════════════
export function OrbitChainHero() {
  return (
    <HeroBase id="16" title="Orbit Chain" tag="BRIDGE ATTACK" subtitle="$81.5M Cross-Chain Structural Weakness">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 500 150" className="w-[700px]">
          {/* Chain A */}
          <rect x="20" y="50" width="100" height="50" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
          <text x="70" y="80" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="12">ETH</text>

          {/* Bridge */}
          <path
            d="M 120 75 Q 250 20 380 75"
            fill="none"
            stroke="#D97706"
            strokeWidth="3"
            strokeDasharray="8 4"
          />
          <text x="250" y="40" textAnchor="middle" fill="#D97706" fontSize="10" fontWeight="bold">BRIDGE</text>

          {/* Chain B */}
          <rect x="380" y="50" width="100" height="50" fill="rgba(220,38,38,0.1)" stroke="#DC2626" />
          <text x="430" y="80" textAnchor="middle" fill="#DC2626" fontSize="12">DRAIN</text>

          {/* Amount */}
          <text x="250" y="130" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="14" fontWeight="bold">$81.5M</text>
        </svg>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 17. POLONIEX - Hot Wallet
// ═══════════════════════════════════════════════════════════════════════════
export function PoloniexHero() {
  return (
    <HeroBase id="17" title="Poloniex" tag="HOT WALLET" subtitle="$130M Multi-Chain Simultaneous Attack">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-4">
          {/* Hot Wallet Center */}
          <div className="w-24 h-24 bg-red-500/10 border-2 border-red-500 rounded-full flex items-center justify-center">
            <span className="text-red-500 text-[10px] font-bold">HOT</span>
          </div>

          {/* Radiating Lines */}
          {['ETH', 'TRX', 'BTC', 'SOL'].map((chain, i) => (
            <div
              key={chain}
              className="absolute w-16 h-16 border border-white/10 flex items-center justify-center"
              style={{
                transform: `rotate(${i * 90}deg) translateX(120px) rotate(-${i * 90}deg)`,
              }}
            >
              <span className="text-white/40 text-[10px]">{chain}</span>
            </div>
          ))}

          {/* Simultaneous Indicator */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 bg-amber-500/10 border border-amber-500/30">
            <span className="text-amber-500 text-[10px] tracking-[0.3em]">SIMULTANEOUS</span>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 18. WAZIRX - Multisig Breach
// ═══════════════════════════════════════════════════════════════════════════
export function WazirXHero() {
  return (
    <HeroBase id="18" title="WazirX" tag="MULTISIG BREACH" subtitle="$235M — Lazarus Multisig Exploit">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-8">
          {/* Multisig Visualization */}
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-12 h-12 border flex items-center justify-center"
                style={{
                  borderColor: i < 4 ? '#DC2626' : 'rgba(255,255,255,0.2)',
                  backgroundColor: i < 4 ? 'rgba(220,38,38,0.1)' : 'transparent',
                }}
              >
                <span className={`text-[10px] ${i < 4 ? 'text-red-400' : 'text-white/20'}`}>
                  {i < 4 ? '✓' : '?'}
                </span>
              </div>
            ))}
          </div>

          {/* Arrow */}
          <div className="text-4xl text-amber-500">→</div>

          {/* Result */}
          <div className="text-center">
            <div className="text-5xl font-black text-red-400">$235M</div>
            <div className="text-xs text-white/40 mt-2">DRAINED</div>
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 19. BYBIT - $1.5B Hack
// ═══════════════════════════════════════════════════════════════════════════
export function BybitHero() {
  return (
    <HeroBase id="19" title="Bybit" tag="RECORD BREAKING" subtitle="$1.5B — Largest Crypto Theft in History">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[12vw] font-black text-red-400 tracking-tighter leading-none opacity-90">
            $1.5B
          </div>
          <div className="mt-8 flex items-center justify-center gap-8">
            <div className="h-[2px] w-24 bg-red-600" />
            <div className="text-red-500 font-mono text-sm tracking-[0.5em]">HISTORY_LARGEST</div>
            <div className="h-[2px] w-24 bg-red-600" />
          </div>

          {/* Chains */}
          <div className="mt-8 flex justify-center gap-4">
            {['ETH', 'stETH', 'cmETH', 'mETH'].map((token) => (
              <div
                key={token}
                className="px-3 py-1 border border-white/10 text-white/40 text-[10px] font-mono"
              >
                {token}
              </div>
            ))}
          </div>
        </div>
      </div>
    </HeroBase>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 20. PATTERN ANALYSIS - $2.6B Map
// ═══════════════════════════════════════════════════════════════════════════
export function PatternAnalysisHero() {
  return (
    <HeroBase id="20" title="Pattern Analysis" tag="METASTUDY" subtitle="Tracing $2.6B — Common Patterns Revealed" variant="amber">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 400 200" className="w-[600px]">
          {/* Connection Lines */}
          <path
            d="M 50 100 L 150 50 L 250 100 L 350 50"
            fill="none"
            stroke="rgba(217,119,6,0.3)"
            strokeWidth="2"
          />
          <path
            d="M 50 100 L 150 150 L 250 100 L 350 150"
            fill="none"
            stroke="rgba(220,38,38,0.3)"
            strokeWidth="2"
          />

          {/* Nodes */}
          {[
            { x: 50, y: 100, label: 'CEX' },
            { x: 150, y: 50, label: 'Privacy' },
            { x: 150, y: 150, label: 'Bridge' },
            { x: 250, y: 100, label: 'Mix' },
            { x: 350, y: 50, label: 'BTC' },
            { x: 350, y: 150, label: 'Exit' },
          ].map((node, i) => (
            <g key={i}>
              <circle
                cx={node.x}
                cy={node.y}
                r="15"
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.3)"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill="rgba(255,255,255,0.5)"
                fontSize="8"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Total */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
          <div className="text-4xl font-black text-white/10">$2.6B</div>
          <div className="text-[10px] text-white/30 tracking-[0.5em]">TOTAL_TRACED</div>
        </div>
      </div>
    </HeroBase>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   EXPORT MAP
════════════════════════════════════════════════════════════════════════════ */

export const HERO_COMPONENTS = {
  '01': SonneFinanceHero,
  '02': KyberSwapHero,
  '03': InfiniHero,
  '04': HedgeyHero,
  '05': CurveFinanceHero,
  '06': PenpieHero,
  '07': UwuLendHero,
  '08': AbracadabraHero,
  '09': MunchablesHero,
  '10': SenecaHero,
  '11': PrismaHero,
  '12': OneInchHero,
  '13': EulerHero,
  '14': StakeComHero,
  '15': RadiantCapitalHero,
  '16': OrbitChainHero,
  '17': PoloniexHero,
  '18': WazirXHero,
  '19': BybitHero,
  '20': PatternAnalysisHero,
} as const
