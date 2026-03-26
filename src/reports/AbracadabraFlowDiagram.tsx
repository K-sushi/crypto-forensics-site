/**
 * Abracadabra Finance Fund Flow Diagram
 * Design: 3 colors max (white/gray, red, amber)
 * Theme: V3 Dark (#020202 background)
 */

export function AbracadabraFlowDiagram() {
  return (
    <div className="overflow-x-auto py-4">
      <svg
        viewBox="0 0 900 950"
        className="w-full max-w-4xl mx-auto"
        style={{ minWidth: '650px' }}
      >
        <defs>
          {/* Arrow markers - 3 colors only */}
          <marker id="arrow-gray-abra" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="rgba(255,255,255,0.4)" />
          </marker>
          <marker id="arrow-red-abra" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#DC2626" />
          </marker>
          <marker id="arrow-amber-abra" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#D97706" />
          </marker>

          {/* Glow effects */}
          <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="glow-amber" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* ROW 0: Exploit Origin */}
        <rect x="275" y="20" width="350" height="50" rx="4" fill="rgba(220,38,38,0.15)" stroke="#DC2626" strokeWidth="2" filter="url(#glow-red)" />
        <text x="450" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#DC2626" fontFamily="monospace">
          Abracadabra gmCauldron Exploit
        </text>
        <text x="450" y="58" textAnchor="middle" fontSize="11" fill="#DC2626" fontFamily="monospace" opacity="0.8">
          $13M (6,260 ETH) — 2025-03-25
        </text>

        {/* Arrow 0→1 */}
        <path d="M450,70 L450,105" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" markerEnd="url(#arrow-gray-abra)" fill="none" />

        {/* ROW 1: Attack Pattern */}
        <rect x="200" y="105" width="500" height="40" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <text x="450" y="130" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          Flash Loan → 5 Cauldrons × 11-12 tx each → Recursive Withdraw
        </text>

        {/* Arrow 1→2 */}
        <path d="M450,145 L450,175" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" markerEnd="url(#arrow-gray-abra)" fill="none" />

        {/* ROW 2: Primary Wallet */}
        <rect x="240" y="175" width="420" height="50" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <text x="450" y="198" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(255,255,255,0.9)" fontFamily="monospace">
          0x7ec4...6b5
        </text>
        <text x="450" y="215" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.45)" fontFamily="monospace">
          Arbitrum • 攻撃者ウォレット • 56 TX
        </text>

        {/* Arrow 2→Railgun */}
        <path d="M450,225 L450,265" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber-abra)" fill="none" />

        {/* ROW 3: Railgun Shield */}
        <rect x="220" y="265" width="460" height="45" rx="4" fill="rgba(217,119,6,0.1)" stroke="#D97706" strokeWidth="1.5" filter="url(#glow-amber)" />
        <text x="450" y="285" textAnchor="middle" fontSize="11" fontWeight="600" fill="#D97706" fontFamily="monospace">
          Railgun Privacy Layer
        </text>
        <text x="450" y="300" textAnchor="middle" fontSize="9" fill="rgba(217,119,6,0.7)" fontFamily="monospace">
          594.51 ETH Shielded → 593.02 ETH Deshielded
        </text>

        {/* Arrow 3→4 */}
        <path d="M450,310 L450,350" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" markerEnd="url(#arrow-gray-abra)" fill="none" />

        {/* ROW 4: Secondary Wallet */}
        <rect x="200" y="350" width="500" height="55" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <text x="450" y="375" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(255,255,255,0.9)" fontFamily="monospace">
          0x3137...fC99 (Secondary)
        </text>
        <text x="450" y="393" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.45)" fontFamily="monospace">
          Ethereum • 31 TX in 3 days • Aave V3 hop
        </text>

        {/* KuCoin badge */}
        <rect x="620" y="355" width="120" height="26" rx="3" fill="rgba(220,38,38,0.2)" stroke="#DC2626" strokeWidth="1.5" />
        <text x="680" y="372" textAnchor="middle" fontSize="10" fontWeight="700" fill="#DC2626" fontFamily="monospace">
          KuCoin 17 ⚠
        </text>
        <path d="M620,368 L700,368" stroke="#DC2626" strokeWidth="0.5" strokeDasharray="4 2" fill="none" />

        {/* Arrow 4→Split */}
        <path d="M450,405 L450,445" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" markerEnd="url(#arrow-gray-abra)" fill="none" />

        {/* ROW 5: Distribution Split */}
        <rect x="150" y="445" width="600" height="45" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="450" y="472" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.7)" fontFamily="monospace">
          Terminal Distribution (~593 ETH / $13M)
        </text>

        {/* Split arrows */}
        <path d="M300,490 L150,530" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
        <path d="M400,490 L350,530" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
        <path d="M500,490 L550,530" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
        <path d="M600,490 L750,530" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />

        {/* ROW 6a: Tornado Cash */}
        <rect x="50" y="530" width="200" height="70" rx="4" fill="rgba(220,38,38,0.1)" stroke="#DC2626" strokeWidth="1.5" />
        <text x="150" y="552" textAnchor="middle" fontSize="11" fontWeight="600" fill="#DC2626" fontFamily="monospace">
          Tornado Cash
        </text>
        <text x="150" y="570" textAnchor="middle" fontSize="10" fill="rgba(220,38,38,0.7)" fontFamily="monospace">
          400 ETH
        </text>
        <text x="150" y="588" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">
          4×100 ETH deposits
        </text>

        {/* ROW 6b: Stargate BSC */}
        <rect x="270" y="530" width="160" height="70" rx="4" fill="rgba(217,119,6,0.1)" stroke="#D97706" strokeWidth="1.5" />
        <text x="350" y="552" textAnchor="middle" fontSize="10" fontWeight="600" fill="#D97706" fontFamily="monospace">
          Stargate → BSC
        </text>
        <text x="350" y="570" textAnchor="middle" fontSize="9" fill="rgba(217,119,6,0.7)" fontFamily="monospace">
          285K USDC + 15 ETH
        </text>
        <text x="350" y="588" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">
          Same EOA 0x3137
        </text>

        {/* ROW 6c: CoW Protocol */}
        <rect x="450" y="530" width="140" height="70" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <text x="520" y="552" textAnchor="middle" fontSize="10" fontWeight="600" fill="rgba(255,255,255,0.8)" fontFamily="monospace">
          CoW Protocol
        </text>
        <text x="520" y="570" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          262K USDC
        </text>
        <text x="520" y="588" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.35)" fontFamily="monospace">
          Settlement traceable
        </text>

        {/* ROW 6d: Others */}
        <rect x="610" y="530" width="200" height="70" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="710" y="552" textAnchor="middle" fontSize="10" fontWeight="600" fill="rgba(255,255,255,0.7)" fontFamily="monospace">
          Other Destinations
        </text>
        <text x="710" y="568" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.45)" fontFamily="monospace">
          Chainflip: 30 ETH→BTC
        </text>
        <text x="710" y="582" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.45)" fontFamily="monospace">
          CCTP Base: 78.7K USDC
        </text>
        <text x="710" y="596" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.45)" fontFamily="monospace">
          0x3137残高: ~$14K
        </text>

        {/* Percentage bars at bottom */}
        <rect x="50" y="620" width="800" height="8" rx="2" fill="rgba(255,255,255,0.05)" />

        {/* Distribution visualization */}
        <rect x="50" y="620" width="488" height="8" rx="2" fill="#DC2626" opacity="0.6" /> {/* 61% Tornado */}
        <rect x="538" y="620" width="136" height="8" fill="#D97706" opacity="0.6" /> {/* 17% BSC */}
        <rect x="674" y="620" width="112" height="8" fill="rgba(255,255,255,0.3)" /> {/* 14% CoW */}
        <rect x="786" y="620" width="64" height="8" rx="2" fill="rgba(255,255,255,0.15)" /> {/* 8% others */}

        {/* Legend */}
        <g transform="translate(50, 650)">
          <rect x="0" y="0" width="12" height="12" fill="#DC2626" opacity="0.6" />
          <text x="18" y="10" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">Tornado Cash 61%</text>

          <rect x="140" y="0" width="12" height="12" fill="#D97706" opacity="0.6" />
          <text x="158" y="10" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">BSC 17%</text>

          <rect x="250" y="0" width="12" height="12" fill="rgba(255,255,255,0.3)" />
          <text x="268" y="10" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">CoW 14%</text>

          <rect x="350" y="0" width="12" height="12" fill="rgba(255,255,255,0.15)" />
          <text x="368" y="10" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">Others 8%</text>
        </g>

        {/* Critical Finding Box */}
        <rect x="50" y="690" width="800" height="80" rx="4" fill="rgba(220,38,38,0.08)" stroke="#DC2626" strokeWidth="1" strokeDasharray="4 2" />
        <text x="70" y="715" fontSize="11" fontWeight="700" fill="#DC2626" fontFamily="monospace">
          ⚠ CRITICAL: KuCoin 17 KYC Link
        </text>
        <text x="70" y="735" fontSize="9" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          0x3137...fC99 へのガス代支払いは KuCoin 17 ホットウォレットから実行。
        </text>
        <text x="70" y="752" fontSize="9" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          法的手続きにより身特定可能 — 最強の実行者特定リンク。
        </text>

        {/* Delta Analysis Box */}
        <rect x="50" y="785" width="800" height="70" rx="4" fill="rgba(217,119,6,0.08)" stroke="#D97706" strokeWidth="1" />
        <text x="70" y="810" fontSize="11" fontWeight="600" fill="#D97706" fontFamily="monospace">
          ◆ 独自発見（外部レポートに含まれない）
        </text>
        <text x="70" y="830" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          • Stargate 586.97 ETH → ETH Mainnet (dstEid=30101) • 二次ウォレット 0x3137 (31 tx)
        </text>
        <text x="70" y="845" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          • KuCoin 17 Gas Funding • Railgun Shield/Deshield • TC制裁解除4日後の相関
        </text>

        {/* Timeline */}
        <g transform="translate(50, 880)">
          <line x1="0" y1="10" x2="800" y2="10" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />

          {/* Timeline points */}
          <circle cx="0" cy="10" r="6" fill="#DC2626" />
          <text x="0" y="35" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">03/21</text>
          <text x="0" y="48" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.3)" fontFamily="monospace">TC制裁解除</text>

          <circle cx="100" cy="10" r="6" fill="#DC2626" />
          <text x="100" y="35" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">03/25</text>
          <text x="100" y="48" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.3)" fontFamily="monospace">攻撃実行</text>

          <circle cx="200" cy="10" r="4" fill="#D97706" />
          <text x="200" y="35" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">03/25</text>
          <text x="200" y="48" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.3)" fontFamily="monospace">Railgun</text>

          <circle cx="350" cy="10" r="4" fill="rgba(255,255,255,0.3)" />
          <text x="350" y="35" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">03/26-28</text>
          <text x="350" y="48" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.3)" fontFamily="monospace">分散・洗浄</text>

          <circle cx="550" cy="10" r="4" fill="#DC2626" />
          <text x="550" y="35" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">02/18</text>
          <text x="550" y="48" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.3)" fontFamily="monospace">TC 400ETH</text>

          <circle cx="700" cy="10" r="4" fill="rgba(255,255,255,0.2)" />
          <text x="700" y="35" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.4)" fontFamily="monospace">現在</text>
          <text x="700" y="48" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.3)" fontFamily="monospace">監視中</text>
        </g>
      </svg>
    </div>
  )
}
