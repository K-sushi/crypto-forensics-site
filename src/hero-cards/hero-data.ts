export interface HeroCase {
  readonly id: number
  readonly title: string
  readonly subtitle: string
  readonly tag: string
  readonly amount: string
  readonly accent: string
}

export const HERO_CASES: readonly HeroCase[] = [
  { id: 0, title: '26億ドルの盗難暗号資産', subtitle: '20件の共通パターン分析', tag: 'CROSS_ANALYSIS', amount: '$2.6B', accent: '#FF5C00' },
  { id: 1, title: 'Bybit', subtitle: '史上最大のサプライチェーン攻撃', tag: 'SUPPLY_CHAIN', amount: '$1.5B', accent: '#EF4444' },
  { id: 2, title: 'WazirX', subtitle: 'マルチシグ署名表示偽装', tag: 'MULTISIG_SPOOF', amount: '$235M', accent: '#EF4444' },
  { id: 3, title: 'Poloniex', subtitle: '3チェーン同時ホットウォレット侵害', tag: 'MULTI_CHAIN', amount: '$130M', accent: '#EF4444' },
  { id: 4, title: 'Orbit Chain', subtitle: 'ブリッジ鍵侵害 — 大晦日の夜襲', tag: 'BRIDGE_BREACH', amount: '$81.5M', accent: '#3B82F6' },
  { id: 5, title: 'Radiant Capital', subtitle: 'マルウェアPDF — 35日の潜伏', tag: 'SOCIAL_ENG', amount: '$50M', accent: '#A855F7' },
  { id: 6, title: 'Stake.com', subtitle: 'FBI 72時間帰属 — 史上最速', tag: 'FBI_ATTRIB', amount: '$41.3M', accent: '#EF4444' },
  { id: 7, title: 'Euler Finance', subtitle: '23日で全額返還 — 完全回収', tag: 'FULL_RECOVERY', amount: '$197M', accent: '#22C55E' },
  { id: 8, title: '1inch', subtitle: 'バウンティ経済学 — 合理的犯罪者', tag: 'BOUNTY_ECON', amount: '$5M', accent: '#F59E0B' },
  { id: 9, title: 'Prisma', subtitle: '偽ホワイトハット — TC入金の矛盾', tag: 'FAKE_WHITEHAT', amount: '$11.1M', accent: '#9CA3AF' },
  { id: 10, title: 'Seneca', subtitle: '自称バウンティ — 攻撃者が報酬を決定', tag: 'SELF_BOUNTY', amount: '$6.4M', accent: '#F59E0B' },
  { id: 11, title: 'Munchables', subtitle: '内部犯行 — L2ロールバック脅威', tag: 'INSIDER', amount: '$62.5M', accent: '#EF4444' },
  { id: 12, title: 'Abracadabra', subtitle: '行動プロファイリングによる追跡', tag: 'BEHAVIORAL', amount: '$13M', accent: '#FF5C00' },
  { id: 13, title: 'UwU Lend', subtitle: 'オラクル操作 — 3日後の再攻撃', tag: 'ORACLE_MANIP', amount: '$23M', accent: '#A855F7' },
  { id: 14, title: 'Penpie', subtitle: '6ヶ月間の毎日リハーサル', tag: 'REHEARSED', amount: '$27M', accent: '#EF4444' },
  { id: 15, title: 'Curve Finance', subtitle: 'MEVボット救出 — コンパイラバグ', tag: 'MEV_RESCUE', amount: '$70M', accent: '#22C55E' },
  { id: 16, title: 'Hedgey', subtitle: '同一関数名 — 2攻撃者の署名', tag: 'CODE_SIG', amount: '$44.7M', accent: '#06B6D4' },
  { id: 17, title: 'Infini', subtitle: '管理者権限の未剥奪 — 5ヶ月の沈黙', tag: 'ADMIN_KEY', amount: '$49.5M', accent: '#EF4444' },
  { id: 18, title: 'KyberSwap', subtitle: '史上初の身代金型DeFi攻撃', tag: 'RANSOM', amount: '$48.8M', accent: '#EF4444' },
  { id: 19, title: 'Sonne Finance', subtitle: '既知脆弱性の5回目再発', tag: 'REPEAT_VULN', amount: '$20M', accent: '#F59E0B' },
]
