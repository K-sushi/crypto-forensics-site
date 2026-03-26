/**
 * Yei Finance Fund Flow Diagram
 * Design: 3 colors max (white/gray, red, amber)
 * Theme: V3 Dark (#020202 background)
 */

export function YeiFlowDiagram() {
  return (
    <div className="overflow-x-auto py-4">
      <svg
        viewBox="0 0 800 900"
        className="w-full max-w-4xl mx-auto"
        style={{ minWidth: '600px' }}
      >
        <defs>
          {/* Arrow markers - 3 colors only */}
          <marker id="arrow-gray" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="rgba(255,255,255,0.4)" />
          </marker>
          <marker id="arrow-red" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#DC2626" />
          </marker>
          <marker id="arrow-amber" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#D97706" />
          </marker>
        </defs>

        {/* ROW 0: Exploit Origin */}
        <rect x="250" y="20" width="300" height="40" rx="4" fill="rgba(220,38,38,0.1)" stroke="#DC2626" strokeWidth="1.5" />
        <text x="400" y="45" textAnchor="middle" fontSize="12" fontWeight="600" fill="#DC2626" fontFamily="monospace">
          Yei Finance Exploit (~$2.4M)
        </text>

        {/* Arrow 0→1 */}
        <path d="M400,60 L400,90" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 1: Chain Hop */}
        <rect x="200" y="90" width="400" height="36" rx="4" fill="rgba(217,119,6,0.1)" stroke="#D97706" strokeWidth="1" />
        <text x="400" y="113" textAnchor="middle" fontSize="10" fill="#D97706" fontFamily="monospace">
          Chain Hop: SEI → BTC → BSC → ETH → BASE → Arb
        </text>

        {/* Arrow 1→2 */}
        <path d="M400,126 L400,156" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 2: Primary Wallet */}
        <rect x="220" y="156" width="360" height="44" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <text x="400" y="176" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.8)" fontFamily="monospace">
          0xcd28...17c5
        </text>
        <text x="400" y="192" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          Arbitrum • Primary Wallet
        </text>

        {/* Arrow 2→PhaseA */}
        <path d="M400,200 L400,230" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 3: Phase A */}
        <rect x="240" y="230" width="320" height="32" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="400" y="250" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          Phase A: 9 Swaps + Stargate (20 tx)
        </text>

        {/* Arrow A→B */}
        <path d="M400,262 L400,290" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 4: Phase B */}
        <rect x="240" y="290" width="320" height="32" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="400" y="310" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          Phase B: DAI → ETH (32 tx, 1.6M DAI)
        </text>

        {/* Arrow B→C */}
        <path d="M400,322 L400,350" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 5: Phase C */}
        <rect x="240" y="350" width="320" height="32" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="400" y="370" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          Phase C: 7 Swaps, DAI→ETH (8 tx)
        </text>

        {/* Arrow C→D */}
        <path d="M400,382 L400,410" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 6: Phase D - Stargate (Amber highlight) */}
        <rect x="220" y="410" width="360" height="36" rx="4" fill="rgba(217,119,6,0.1)" stroke="#D97706" strokeWidth="1.5" />
        <text x="400" y="433" textAnchor="middle" fontSize="11" fontWeight="600" fill="#D97706" fontFamily="monospace">
          Phase D: Stargate → ETH Mainnet (587 ETH)
        </text>

        {/* Arrow D→ETH wallet */}
        <path d="M400,446 L400,480" stroke="#D97706" strokeWidth="1.5" markerEnd="url(#arrow-amber)" fill="none" />

        {/* ROW 7: ETH wallet */}
        <rect x="230" y="480" width="340" height="44" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <text x="400" y="500" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.8)" fontFamily="monospace">
          0xcd28...17c5
        </text>
        <text x="400" y="516" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          Ethereum • 596 ETH
        </text>

        {/* Arrow ETH→Aave */}
        <path d="M400,524 L400,554" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 8: Aave V3 */}
        <rect x="230" y="554" width="340" height="36" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <text x="400" y="577" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          Aave V3 Deposit → aEthWETH
        </text>

        {/* Arrow Aave→Secondary */}
        <path d="M400,590 L400,620" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 9: Secondary Wallet with KuCoin badge */}
        <rect x="210" y="620" width="380" height="48" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <text x="400" y="640" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.8)" fontFamily="monospace">
          0x3137...fC99 (Secondary)
        </text>
        <text x="400" y="658" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          aEthWETH transfer • 31 tx in 3 days
        </text>

        {/* KuCoin badge (Red - critical) */}
        <rect x="600" y="625" width="110" height="24" rx="3" fill="rgba(220,38,38,0.15)" stroke="#DC2626" strokeWidth="1" />
        <text x="655" y="641" textAnchor="middle" fontSize="9" fontWeight="700" fill="#DC2626" fontFamily="monospace">
          KuCoin 17 Gas ⚠
        </text>
        <path d="M600,637 L590,637" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 2" fill="none" />

        {/* Discovery badge */}
        <rect x="600" y="652" width="110" height="20" rx="3" fill="rgba(217,119,6,0.15)" stroke="#D97706" strokeWidth="1" />
        <text x="655" y="665" textAnchor="middle" fontSize="8" fill="#D97706" fontFamily="monospace">
          ◆ Our Phase 3
        </text>

        {/* Arrow Secondary→Railgun */}
        <path d="M400,668 L400,700" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 10: Railgun */}
        <rect x="230" y="700" width="340" height="36" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <text x="400" y="723" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="monospace">
          Railgun Privacy Layer (593 ETH)
        </text>

        {/* Arrow Railgun→Distribution */}
        <path d="M400,736 L400,770" stroke="rgba(255,255,255,0.4)" strokeWidth="1" markerEnd="url(#arrow-gray)" fill="none" />

        {/* ROW 11: Distribution */}
        <rect x="150" y="770" width="500" height="100" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="400" y="790" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.7)" fontFamily="monospace">
          Terminal Distribution (593 ETH)
        </text>

        {/* Distribution items */}
        <text x="180" y="820" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          • Tornado Cash: 400 ETH (57%)
        </text>
        <text x="180" y="840" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          • BSC via Stargate: 285K USDC + 15 ETH
        </text>
        <text x="450" y="820" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          • Base via CCTP: 78.7K USDC
        </text>
        <text x="450" y="840" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          • Chainflip: 30 ETH→BTC
        </text>
        <text x="450" y="860" fontSize="9" fill="rgba(255,255,255,0.5)" fontFamily="monospace">
          • CoW Protocol: 262K USDC
        </text>
      </svg>
    </div>
  )
}
