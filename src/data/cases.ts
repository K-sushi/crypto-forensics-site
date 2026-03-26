export interface FeaturedCase {
  readonly id: string
  readonly badge: 'HIGH' | 'RECOVERY' | 'EXOTIC'
  readonly name: string
  readonly protocol: string
  readonly date: string
  readonly amount: string
  readonly category: string
  readonly keyFinding: string
  readonly details: readonly string[]
}

export const featuredCases: readonly FeaturedCase[] = [
  {
    id: 'BYBIT-2025-001',
    badge: 'HIGH',
    name: 'Bybit',
    protocol: 'Lazarus Group',
    date: '2025.02',
    amount: '$1.5B',
    category: 'Lazarus',
    keyFinding: '10,000 ETH × 41 均一分散パターン（新TTP）',
    details: [
      '北朝鮮 Lazarus Group 帰属 — FBI 確認済み',
      'Safe{Wallet} インフラ侵害経由',
      '6件の Lazarus クラスターを接続',
      'タイムゾーンデュアルピーク — チーム運用を示唆',
    ],
  },
  {
    id: 'ABRA-2025-001',
    badge: 'HIGH',
    name: 'Abracadabra',
    protocol: 'gmCauldron',
    date: '2025.03',
    amount: '$13M',
    category: 'DeFi',
    keyFinding: 'TC制裁解除4日後の実行タイミング',
    details: [
      'OFAC Tornado Cash 制裁解除との相関（独自発見）',
      'CV=1.978 でヒューマン確認、UTC+5/+6',
      '開示請求テンプレート 3件納品: TC / Stargate / KuCoin',
      'atInverseBrah クラスター接続（$8,070万）',
    ],
  },
  {
    id: 'YEI-2024-001',
    badge: 'HIGH',
    name: 'Yei Finance',
    protocol: 'Serial Exploiter',
    date: '2024.12',
    amount: '$2.4M',
    category: 'DeFi',
    keyFinding: 'KuCoin KYC リンケージ — subpoena 直結',
    details: [
      'KuCoin deposit (block 21,852,793) から KYC 特定',
      'シリアルエクスプロイター 5+件/$20M+ を接続',
      'safe-relayer.eth ENS → zkLend フィッシング接続',
      'タイムゾーン: UTC+2~+3（東ヨーロッパ）',
    ],
  },
  {
    id: 'EULER-2023-001',
    badge: 'RECOVERY',
    name: 'Euler Finance',
    protocol: 'Full Recovery',
    date: '2023.03',
    amount: '$197M',
    category: 'Recovery',
    keyFinding: '23日で100%返還 — 交渉プロセス全解析',
    details: [
      'ハッキング史上最大の完全回収',
      '0x0000...dEAD への象徴的送金 — 交渉シグナル',
      '脅迫→対話→全額返還の段階を文書化',
      '資金回収プレイブックとして活用可能',
    ],
  },
  {
    id: 'CURVE-2023-001',
    badge: 'HIGH',
    name: 'Curve Finance',
    protocol: 'MEV Rescue',
    date: '2023.07',
    amount: '$70M',
    category: 'DeFi',
    keyFinding: 'MEVボットが攻撃者をフロントラン — $52M救出',
    details: [
      'Vyper コンパイラ 0-day リエントランシーガード不具合',
      'c0ffeebabe.eth が $52M をホワイトハット救出',
      '複数プール同時攻撃 — alETH, msETH, pETH',
      'コンパイラレベル脆弱性の法的責任論点',
    ],
  },
]

export const portfolioStats = [
  { label: 'Total Tracked', value: '$2.618B' },
  { label: 'Cases Analyzed', value: '20' },
  { label: 'Blockchains', value: '14' },
  { label: 'Evidence Artifacts', value: '120' },
] as const
