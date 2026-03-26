import { AbstractHeroBase, AbstractGrid, AbstractRings, AbstractHexGrid, AbstractWaves, AbstractDots, AbstractDiagonals, AbstractCube, AbstractTriangles, AbstractSpiral, AbstractNoise, AbstractConnections } from './AbstractHeroPatterns'

/* ═══════════════════════════════════════════════════════════════════════════
   20 Abstract Hero Components
   黒背景 + 幾何学パターン + ミニマル
════════════════════════════════════════════════════════════════════════════ */

// 01: Sonne Finance - Empty Market Trap
export function SonneFinanceHero() {
  return (
    <AbstractHeroBase id="01" title="Sonne Finance" tag="EMPTY MARKET TRAP" accentColor="#DC2626">
      <AbstractGrid color="#DC2626" opacity={0.08} />
      <AbstractRings cx={600} cy={315} color="#DC2626" />
      <AbstractDots color="#FFFFFF" density={60} />
    </AbstractHeroBase>
  )
}

// 02: KyberSwap - Protocol Ransom
export function KyberSwapHero() {
  return (
    <AbstractHeroBase id="02" title="KyberSwap" tag="PROTOCOL RANSOM" accentColor="#D97706">
      <AbstractDiagonals color="#D97706" />
      <AbstractCube x={600} y={315} size={100} color="#D97706" />
      <AbstractNoise color="#FFFFFF" count={150} />
    </AbstractHeroBase>
  )
}

// 03: Infini - Admin Privilege Breach
export function InfiniHero() {
  return (
    <AbstractHeroBase id="03" title="Infini" tag="ADMIN PRIVILEGE BREACH" accentColor="#DC2626">
      <AbstractRings cx={400} cy={315} color="#DC2626" />
      <AbstractRings cx={800} cy={315} color="#FFFFFF" />
      <AbstractConnections color="#DC2626" nodes={6} />
    </AbstractHeroBase>
  )
}

// 04: Hedgey atInverseBrah - Function Name Code
export function HedgeyHero() {
  return (
    <AbstractHeroBase id="04" title="Hedgey atInverseBrah" tag="FUNCTION NAME CODE" accentColor="#D97706">
      <AbstractHexGrid color="#D97706" />
      <AbstractTriangles color="#D97706" />
    </AbstractHeroBase>
  )
}

// 05: Curve Finance - MEV Rescue
export function CurveFinanceHero() {
  return (
    <AbstractHeroBase id="05" title="Curve Finance" tag="MEV RESCUE" accentColor="#FFFFFF">
      <AbstractWaves color="#FFFFFF" count={7} />
      <AbstractSpiral cx={600} cy={315} color="#FFFFFF" turns={4} />
      <AbstractDots color="#DC2626" density={80} />
    </AbstractHeroBase>
  )
}

// 06: Penpie - Planned Crime
export function PenpieHero() {
  return (
    <AbstractHeroBase id="06" title="Penpie" tag="PLANNED CRIME" accentColor="#DC2626">
      <AbstractGrid color="#DC2626" opacity={0.12} />
      <AbstractRings cx={300} cy={200} color="#DC2626" />
      <AbstractRings cx={900} cy={400} color="#D97706" />
      <AbstractNoise color="#FFFFFF" count={100} />
    </AbstractHeroBase>
  )
}

// 07: UwU Lend - Oracle Manipulation
export function UwULendHero() {
  return (
    <AbstractHeroBase id="07" title="UwU Lend" tag="ORACLE MANIPULATION" accentColor="#D97706">
      <AbstractWaves color="#D97706" count={5} />
      <AbstractConnections color="#D97706" nodes={10} />
      <AbstractDots color="#FFFFFF" density={50} />
    </AbstractHeroBase>
  )
}

// 08: Abracadabra - Behavioral Analysis
export function AbracadabraHero() {
  return (
    <AbstractHeroBase id="08" title="Abracadabra" tag="BEHAVIORAL ANALYSIS" accentColor="#DC2626">
      <AbstractSpiral cx={600} cy={315} color="#DC2626" turns={5} />
      <AbstractRings cx={600} cy={315} color="#FFFFFF" />
      <AbstractGrid color="#DC2626" opacity={0.05} />
    </AbstractHeroBase>
  )
}

// 09: Munchables - Insider Recovery
export function MunchablesHero() {
  return (
    <AbstractHeroBase id="09" title="Munchables" tag="INSIDER RECOVERY" accentColor="#D97706">
      <AbstractCube x={600} y={315} size={120} color="#D97706" />
      <AbstractHexGrid color="#FFFFFF" />
      <AbstractNoise color="#D97706" count={80} />
    </AbstractHeroBase>
  )
}

// 10: Seneca - Self-Claimed Bounty
export function SenecaHero() {
  return (
    <AbstractHeroBase id="10" title="Seneca" tag="SELF-CLAIMED BOUNTY" accentColor="#FFFFFF">
      <AbstractTriangles color="#FFFFFF" />
      <AbstractRings cx={600} cy={315} color="#D97706" />
      <AbstractDots color="#DC2626" density={70} />
    </AbstractHeroBase>
  )
}

// 11: Prisma - Contradiction
export function PrismaHero() {
  return (
    <AbstractHeroBase id="11" title="Prisma" tag="CONTRADICTION" accentColor="#D97706">
      <AbstractHexGrid color="#D97706" />
      <AbstractSpiral cx={600} cy={315} color="#DC2626" turns={3} />
      <AbstractNoise color="#FFFFFF" count={120} />
    </AbstractHeroBase>
  )
}

// 12: 1inch - 90% Return
export function OneInchHero() {
  return (
    <AbstractHeroBase id="12" title="1inch" tag="90% RETURN" accentColor="#FFFFFF">
      <AbstractRings cx={600} cy={315} color="#FFFFFF" />
      <AbstractGrid color="#FFFFFF" opacity={0.1} />
      <AbstractConnections color="#D97706" nodes={8} />
    </AbstractHeroBase>
  )
}

// 13: Euler - Full Return
export function EulerHero() {
  return (
    <AbstractHeroBase id="13" title="Euler" tag="FULL RETURN" accentColor="#FFFFFF">
      <AbstractSpiral cx={600} cy={315} color="#FFFFFF" turns={6} />
      <AbstractRings cx={600} cy={315} color="#FFFFFF" />
      <AbstractDots color="#FFFFFF" density={40} />
    </AbstractHeroBase>
  )
}

// 14: Stake.com - Lazarus Confirmed
export function StakeComHero() {
  return (
    <AbstractHeroBase id="14" title="Stake.com" tag="LAZARUS CONFIRMED" accentColor="#DC2626">
      <AbstractGrid color="#DC2626" opacity={0.15} />
      <AbstractTriangles color="#DC2626" />
      <AbstractNoise color="#FFFFFF" count={200} />
    </AbstractHeroBase>
  )
}

// 15: Radiant Capital - Malware
export function RadiantCapitalHero() {
  return (
    <AbstractHeroBase id="15" title="Radiant Capital" tag="MALWARE" accentColor="#DC2626">
      <AbstractWaves color="#DC2626" count={8} />
      <AbstractHexGrid color="#DC2626" />
      <AbstractDots color="#FFFFFF" density={30} />
    </AbstractHeroBase>
  )
}

// 16: Orbit Chain - Bridge Attack
export function OrbitChainHero() {
  return (
    <AbstractHeroBase id="16" title="Orbit Chain" tag="BRIDGE ATTACK" accentColor="#D97706">
      <AbstractConnections color="#D97706" nodes={12} />
      <AbstractRings cx={400} cy={315} color="#D97706" />
      <AbstractRings cx={800} cy={315} color="#DC2626" />
      <AbstractGrid color="#FFFFFF" opacity={0.05} />
    </AbstractHeroBase>
  )
}

// 17: Poloniex - Hot Wallet
export function PoloniexHero() {
  return (
    <AbstractHeroBase id="17" title="Poloniex" tag="HOT WALLET" accentColor="#DC2626">
      <AbstractCube x={600} y={315} size={90} color="#DC2626" />
      <AbstractDiagonals color="#DC2626" />
      <AbstractNoise color="#FFFFFF" count={180} />
    </AbstractHeroBase>
  )
}

// 18: WazirX - Multisig Breach
export function WazirXHero() {
  return (
    <AbstractHeroBase id="18" title="WazirX" tag="MULTISIG BREACH" accentColor="#D97706">
      <AbstractHexGrid color="#D97706" />
      <AbstractRings cx={600} cy={315} color="#DC2626" />
      <AbstractTriangles color="#D97706" />
    </AbstractHeroBase>
  )
}

// 19: Bybit - $1.5B Hack
export function BybitHero() {
  return (
    <AbstractHeroBase id="19" title="Bybit" tag="$1.5B HACK" accentColor="#DC2626">
      <AbstractGrid color="#DC2626" opacity={0.2} />
      <AbstractSpiral cx={600} cy={315} color="#DC2626" turns={8} />
      <AbstractNoise color="#FFFFFF" count={300} />
    </AbstractHeroBase>
  )
}

// 20: Pattern Analysis - $2.6B Map
export function PatternAnalysisHero() {
  return (
    <AbstractHeroBase id="20" title="Pattern Analysis" tag="$2.6B MAP" accentColor="#FFFFFF">
      <AbstractConnections color="#FFFFFF" nodes={15} />
      <AbstractGrid color="#FFFFFF" opacity={0.08} />
      <AbstractRings cx={600} cy={315} color="#D97706" />
      <AbstractDots color="#DC2626" density={50} />
    </AbstractHeroBase>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   Export Map
════════════════════════════════════════════════════════════════════════════ */

export const ABSTRACT_HERO_COMPONENTS = {
  '01': SonneFinanceHero,
  '02': KyberSwapHero,
  '03': InfiniHero,
  '04': HedgeyHero,
  '05': CurveFinanceHero,
  '06': PenpieHero,
  '07': UwULendHero,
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
}
