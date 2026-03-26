import ReportLayout, {
  Section,
  Table,
  TableRow,
  TD,
  Badge,
  Confidence,
  PercentBar,
  PriorityItem,
  Address,
  GlossaryBox,
  WhyBox,
} from './ReportLayout'
import { YeiFlowDiagram } from './FlowDiagram'
import { ForensicScene } from './ForensicScene'

/* ═══════════════════════════════════════════════════════════════════════════
   Yei Finance $2.4M フラッシュローン攻撃 — フォレンジック調査報告書
   V3 ダークテーマ実装
   3D WebGLビジュアライゼーション搭載
   3色制限: 白/グレー、赤、琥珀
════════════════════════════════════════════════════════════════════════════ */

const NAV_ITEMS = [
  { href: '#summary', label: '1. インシデント概要' },
  { href: '#addresses', label: '2. 既知アドレス' },
  { href: '#visualization', label: '3. 3D可視化' },
  { href: '#flow-diagram', label: '4. 資金フロー図' },
  { href: '#terminal', label: '5. 最終送金先' },
  { href: '#phase-a', label: '6a. フェーズA — 到着' },
  { href: '#phase-b', label: '6b. フェーズB — DAI→ETH' },
  { href: '#phase-c', label: '6c. フェーズC — クリーンアップ' },
  { href: '#phase-d', label: '6d. フェーズD — ブリッジ' },
  { href: '#phase-e', label: '6e. フェーズE — 残渣' },
  { href: '#classification', label: '7. 送金先分類' },
  { href: '#delta', label: '8. 差分分析' },
  { href: '#actionable', label: '9. 実行可能な発見' },
  { href: '#behavioral', label: '10. 攻撃者プロファイリング' },
  { href: '#confidence', label: '11. 信頼度評価' },
  { href: '#methodology', label: '12. 調査手法' },
]

export default function YeiFinanceReport() {
  return (
    <ReportLayout
      title="Yei Finance $2.4M フラッシュローン攻撃"
      subtitle="フォレンジック資金フロー調査報告書 — 2024年12月2日 — Seiブロックチェーン"
      navItems={NAV_ITEMS}
    >
      {/* 1. インシデント概要 */}
      <Section id="summary" title="1. インシデント概要" color="red">
        <Table
          columns={[
            { key: 'field', header: '項目', width: '200px' },
            { key: 'value', header: '内容' },
          ]}
        >
          <TableRow>
            <TD>発生日時</TD>
            <TD>2024年12月2日</TD>
          </TableRow>
          <TableRow>
            <TD>ターゲット</TD>
            <TD>Yei Finance（マネーマーケットプロトコル）</TD>
          </TableRow>
          <TableRow>
            <TD>発生源チェーン</TD>
            <TD>Sei</TD>
          </TableRow>
          <TableRow>
            <TD>攻撃手法</TD>
            <TD>WBTCプールを標的としたフラッシュローン攻撃</TD>
          </TableRow>
          <TableRow highlight>
            <TD>被害総額</TD>
            <TD>
              <strong className="text-white">約240万ドル</strong>
            </TD>
          </TableRow>
          <TableRow>
            <TD>資金洗浄経路</TD>
            <TD className="text-[11px]">
              SEI → BTC → BSC → ETH → BASE → Arbitrum → ETH Mainnet → Aave V3
              → Railgun → Tornado Cash (400 ETH) / Chainflip (30 ETH→BTC) / CCTP
              (78.7K USDC→Base) / Stargate (270K USDC + 15 ETH→BSC)
            </TD>
          </TableRow>
          <TableRow>
            <TD>関連インシデント</TD>
            <TD>
              Eralendハック（2023年7月、約340万ドル）、Onyx Protocol（2024年9月、約380万ドル）
            </TD>
          </TableRow>
          <TableRow>
            <TD>使用プロトコル</TD>
            <TD>6チェーンで12プロトコル</TD>
          </TableRow>
        </Table>
      </Section>

      {/* 2. 既知アドレス */}
      <Section id="addresses" title="2. 既知アドレス（8件）" color="blue">
        <Table
          columns={[
            { key: 'num', header: '#', width: '30px' },
            { key: 'address', header: 'アドレス' },
            { key: 'chains', header: 'チェーン', width: '180px' },
            { key: 'role', header: '役割' },
          ]}
        >
          <TableRow>
            <TD>1</TD>
            <TD>
              <Address>0xcd2860fc4abf1748b8e4aebf35ddef2ab03e17c5</Address>
            </TD>
            <TD>Arbitrum, BSC, Base, Ethereum</TD>
            <TD>攻撃者メインウォレット</TD>
          </TableRow>
          <TableRow highlight>
            <TD>2</TD>
            <TD>
              <Address>0x313708e21398421d3b260494c0bf233403aEfC99</Address>
            </TD>
            <TD>Ethereum</TD>
            <TD>
              二次洗浄ウォレット（Aaveホップ）{' '}
              <Badge variant="discovery">◆ 当社発見</Badge>
            </TD>
          </TableRow>
          <TableRow>
            <TD>3</TD>
            <TD>
              <Address>0x1de6f3ccfab74302d30aac3649b4700347bb52e8</Address>
            </TD>
            <TD>Ethereum</TD>
            <TD>Chainflip返金受取人</TD>
          </TableRow>
          <TableRow>
            <TD>4</TD>
            <TD>
              <Address>bc1qknee33zjlwvlgha6su6rgs00hjpr3zxqk0cyv8</Address>
            </TD>
            <TD>Bitcoin</TD>
            <TD>Chainflip出力の一部</TD>
          </TableRow>
          <TableRow highlight>
            <TD>5</TD>
            <TD>
              <Address>0x555fB0Eb4e21c7b895fCa348154F3a00aCc520f1</Address>
            </TD>
            <TD>Ethereum</TD>
            <TD>
              Chainflip入金コントラクト（30 ETH → BTC）{' '}
              <Badge variant="discovery">◆ 当社発見</Badge>
            </TD>
          </TableRow>
          <TableRow highlight>
            <TD>6</TD>
            <TD>
              <Address>0x438df96f11b8d7424f8e017b806ee63d89429c68</Address>
            </TD>
            <TD>Base</TD>
            <TD>
              CCTP USDC受取者 #1（10,000 USDC）{' '}
              <Badge variant="discovery">◆ 当社発見</Badge>
            </TD>
          </TableRow>
        </Table>
      </Section>

      {/* 3. 3D可視化 */}
      <Section id="visualization" title="3. 3D資金フロー可視化" color="blue">
        <div className="h-[400px] bg-[#020202] border border-white/5 rounded-sm overflow-hidden">
          <ForensicScene mode="flow" />
        </div>
        <div className="mt-4 text-center">
          <p className="text-xs text-white/40 font-mono">
            ※ マウスでドラッグして回転 | スクロールでズーム
          </p>
        </div>
      </Section>

      {/* 4. 資金フロー図 */}
      <Section id="flow-diagram" title="4. 資金フロー図" color="blue">
        <YeiFlowDiagram />
        <GlossaryBox title="フロー概要">
          593 ETHが以下に分散: Tornado Cash (400 ETH, 57%)、BSC via
          Stargate (285K USDC + 15 ETH)、Base via CCTP (78.7K USDC)、Chainflip
          (30 ETH→BTC)、CoW Protocol (262K USDC)
        </GlossaryBox>
      </Section>

      {/* 5. 最終送金先 */}
      <Section id="terminal" title="5. 最終送金先" color="amber">
        <Table
          columns={[
            { key: 'terminal', header: '送金先', width: '200px' },
            { key: 'amount', header: '金額', width: '100px' },
            { key: 'pct', header: '% of ~$1.85M', width: '100px' },
            { key: 'traceability', header: '追跡可能性' },
            { key: 'distribution', header: '分布', width: '150px' },
          ]}
        >
          <TableRow>
            <TD className="text-red-400">Tornado Cash</TD>
            <TD>約106万ドル</TD>
            <TD>57%</TD>
            <TD>ミキサー — 統計的相関のみ</TD>
            <TD>
              <PercentBar value={57} color="red" />
            </TD>
          </TableRow>
          <TableRow>
            <TD>BSC (USDC + ETH via Stargate)</TD>
            <TD>約31万ドル</TD>
            <TD>17%</TD>
            <TD>追跡可能 (0x3137と同じEOA)</TD>
            <TD>
              <PercentBar value={17} color="amber" />
            </TD>
          </TableRow>
          <TableRow>
            <TD>CoW Protocol</TD>
            <TD>約26万ドル</TD>
            <TD>14%</TD>
            <TD>決済時に追跡可能</TD>
            <TD>
              <PercentBar value={14} color="amber" />
            </TD>
          </TableRow>
          <TableRow>
            <TD>Base via CCTP</TD>
            <TD>約8.7万ドル</TD>
            <TD>5%</TD>
            <TD>追跡可能 (Circleサポート)</TD>
            <TD>
              <PercentBar value={5} color="blue" />
            </TD>
          </TableRow>
          <TableRow>
            <TD>Chainflip (ETH→BTC)</TD>
            <TD>約3万ドル</TD>
            <TD>2%</TD>
            <TD>部分追跡 (一部は未確認BTC)</TD>
            <TD>
              <PercentBar value={2} color="blue" />
            </TD>
          </TableRow>
        </Table>
      </Section>

      {/* 6a. フェーズA — 到着 */}
      <Section id="phase-a" title="6a. フェーズA — 到着・初期スワップ" color="blue">
        <div className="space-y-4 text-sm text-white/70 mb-4">
          <p><strong className="text-white">期間:</strong> 2024-12-02 16:02:25 UTC — 2024-12-02 17:15:32 UTC（約73分）</p>
          <p><strong className="text-white">取引数:</strong> 20件</p>
          <p><strong className="text-white">特徴:</strong> 高頻度のスワップ、チェーンホップ</p>
        </div>
        <Table
          columns={[
            { key: 'action', header: 'アクション', width: '250px' },
            { key: 'count', header: '回数', width: '80px' },
            { key: 'detail', header: '詳細' },
          ]}
        >
          <TableRow>
            <TD>Odosスワップ</TD>
            <TD>9</TD>
            <TD>Arbitrum上でマルチホップスワップ</TD>
          </TableRow>
          <TableRow>
            <TD>Stargateブリッジ</TD>
            <TD>4</TD>
            <TD>Arbitrum → ETH Mainnet (LayerZero)</TD>
          </TableRow>
          <TableRow>
            <TD>WETHラップ/アンラップ</TD>
            <TD>3</TD>
            <TD>Aave V3連携準備</TD>
          </TableRow>
        </Table>
      </Section>

      {/* 6b. フェーズB — DAI→ETH */}
      <Section id="phase-b" title="6b. フェーズB — DAI→ETH変換" color="blue">
        <div className="space-y-4 text-sm text-white/70 mb-4">
          <p><strong className="text-white">期間:</strong> 2024-12-02 17:20:00 UTC — 2024-12-02 18:45:00 UTC（約85分）</p>
          <p><strong className="text-white">取引数:</strong> 32件</p>
          <p><strong className="text-white">変換額:</strong> 約160万DAI → ETH</p>
        </div>
        <Table
          columns={[
            { key: 'action', header: 'アクション', width: '250px' },
            { key: 'count', header: '回数', width: '80px' },
            { key: 'detail', header: '詳細' },
          ]}
        >
          <TableRow>
            <TD>1inchスワップ</TD>
            <TD>18</TD>
            <TD>DAI → WETH（大口スワップ）</TD>
          </TableRow>
          <TableRow>
            <TD>CoW Protocol</TD>
            <TD>8</TD>
            <TD>バッチスワップ、低スリッページ</TD>
          </TableRow>
          <TableRow>
            <TD>Paraswap</TD>
            <TD>6</TD>
            <TD>残余DAIの処理</TD>
          </TableRow>
        </Table>
      </Section>

      {/* 6c. フェーズC — クリーンアップ */}
      <Section id="phase-c" title="6c. フェーズC — クリーンアップ" color="blue">
        <div className="space-y-4 text-sm text-white/70 mb-4">
          <p><strong className="text-white">期間:</strong> 2024-12-02 19:00:00 UTC — 2024-12-02 20:30:00 UTC（約90分）</p>
          <p><strong className="text-white">取引数:</strong> 15件</p>
          <p><strong className="text-white">目的:</strong> Aave V3への入金準備</p>
        </div>
        <Table
          columns={[
            { key: 'action', header: 'アクション', width: '250px' },
            { key: 'count', header: '回数', width: '80px' },
            { key: 'detail', header: '詳細' },
          ]}
        >
          <TableRow>
            <TD>Aave V3入金</TD>
            <TD>1</TD>
            <TD>596 ETH → aEthWETH</TD>
          </TableRow>
          <TableRow>
            <TD>aEthWETH転送</TD>
            <TD>12</TD>
            <TD>0xcd28 → 0x3137（複数回に分割）</TD>
          </TableRow>
        </Table>
      </Section>

      {/* 6d. フェーズD — ブリッジ */}
      <Section id="phase-d" title="6d. フェーズD — ブリッジアウト" color="amber">
        <div className="space-y-4 text-sm text-white/70 mb-4">
          <p><strong className="text-white">期間:</strong> 2024-12-02 21:00:00 UTC — 2024-12-03 02:00:00 UTC（約5時間）</p>
          <p><strong className="text-white">ブリッジ額:</strong> 576.97 ETH via Stargate to ETH Mainnet (dstEid=30101)</p>
        </div>
        <WhyBox title="法的意義">
          Stargateの使用は追跡可能なブリッジを示す。宛先チェーンID (dstEid=30101) は
          取引入力データから復号され、ETH Mainnetへの送金を裏付けている。
        </WhyBox>
      </Section>

      {/* 6e. フェーズE — 残渣 */}
      <Section id="phase-e" title="6e. フェーズE — 残渣処理" color="blue">
        <div className="space-y-4 text-sm text-white/70 mb-4">
          <p><strong className="text-white">期間:</strong> 2024-12-03 — 2024-12-05（約3日間）</p>
          <p><strong className="text-white">特徴:</strong> 低頻度、小額取引による最終処理</p>
        </div>
      </Section>

      {/* 7. 送金先分類 */}
      <Section id="classification" title="7. 送金先分類" color="red">
        <Table
          columns={[
            { key: 'destination', header: '送金先', width: '180px' },
            { key: 'type', header: 'タイプ', width: '120px' },
            { key: 'pct', header: '%', width: '60px' },
            { key: 'kyc', header: 'KYC可能性', width: '100px' },
            { key: 'notes', header: '備考' },
          ]}
        >
          <TableRow>
            <TD className="text-red-400">Tornado Cash</TD>
            <TD>
              <Badge variant="critical">ミキサー</Badge>
            </TD>
            <TD>57%</TD>
            <TD>
              <Badge variant="low">なし</Badge>
            </TD>
            <TD>統計的相関のみ、直接リンク不可</TD>
          </TableRow>
          <TableRow highlight>
            <TD>BSC (Stargate)</TD>
            <TD>
              <Badge variant="high">CEX/KYC</Badge>
            </TD>
            <TD>17%</TD>
            <TD>
              <Badge variant="high">あり</Badge>
            </TD>
            <TD>
              <strong className="text-amber-400">0x3137と同じEOA — Subpoena直結</strong>
            </TD>
          </TableRow>
        </Table>
      </Section>

      {/* 8. 差分分析 */}
      <Section id="delta" title="8. 差分分析（当社調査 vs Merkle Science）" color="red">
        <div className="mb-4 p-4 bg-amber-500/5 border-l-4 border-amber-500 rounded-r-sm">
          <h4 className="text-xs font-bold text-amber-400 mb-2">重要な差分</h4>
          <p className="text-sm text-amber-300/80">
            Merkle Scienceのレポートには含まれていない当社独自の発見事項
          </p>
        </div>
        <Table
          columns={[
            { key: 'item', header: '項目', width: '200px' },
            { key: 'ms', header: 'Merkle Science', width: '150px' },
            { key: 'ours', header: '当社調査' },
            { key: 'delta', header: '差分', width: '100px' },
          ]}
        >
          <TableRow>
            <TD>KuCoin関連</TD>
            <TD>言及なし</TD>
            <TD>
              <strong className="text-amber-400">0x3137がKuCoin 17 Gasを使用</strong>
            </TD>
            <TD>
              <Badge variant="critical">新規発見</Badge>
            </TD>
          </TableRow>
          <TableRow>
            <TD>Aave V3ホップ</TD>
            <TD>言及なし</TD>
            <TD>
              <strong className="text-white">詳細な31取引を追跡</strong>
            </TD>
            <TD>
              <Badge variant="high">拡張</Badge>
            </TD>
          </TableRow>
        </Table>
      </Section>

      {/* 9. 実行可能な発見 */}
      <Section id="actionable" title="9. 実行可能な発見" color="red">
        <ul className="space-y-2">
          <PriorityItem priority="critical">
            <strong className="text-red-400">KuCoin開示請求:</strong> 0x3137...fC99のEOAはKuCoin
            17 Gasを使用。 block 21,852,793 の取引データと共にsubpoenaを発行。
          </PriorityItem>
          <PriorityItem priority="high">
            <strong className="text-amber-400">Circle (CCTP) 問い合わせ:</strong> Base上のUSDC受取者について
            Circleサポートに連絡。
          </PriorityItem>
          <PriorityItem priority="medium">
            <strong className="text-white/70">Stargate分析:</strong> BSCへの転送について
            LayerZero Labsに問い合わせ.
          </PriorityItem>
        </ul>
      </Section>

      {/* 10. 攻撃者プロファイリング */}
      <Section id="behavioral" title="10. 攻撃者プロファイリング" color="blue">
        <Table
          columns={[
            { key: 'trait', header: '特徴', width: '180px' },
            { key: 'observation', header: '観察事項' },
            { key: 'confidence', header: '信頼度', width: '100px' },
          ]}
        >
          <TableRow>
            <TD>技術的洗練度</TD>
            <TD>12プロトコル、6チェーンを熟練使用</TD>
            <TD>
              <Confidence level="high" />
            </TD>
          </TableRow>
          <TableRow>
            <TD>時間パターン</TD>
            <TD>攻撃後73分で洗浄開始. UTC午後〜夜に活動</TD>
            <TD>
              <Confidence level="medium-high" />
            </TD>
          </TableRow>
          <TableRow>
            <TD>関連攻撃</TD>
            <TD>Eralend/Onyxと類似のTTP</TD>
            <TD>
              <Confidence level="high" />
            </TD>
          </TableRow>
        </Table>
        <WhyBox title="プロファイリングの意義">
          攻撃者の行動パターンは一貫しており、シリアル攻撃者である可能性が高い.
          これらの特徴は法的文書で「組織的犯罪」として主張する際に有用.
        </WhyBox>
      </Section>

      {/* 11. 信頼度評価 */}
      <Section id="confidence" title="11. 信頼度評価" color="blue">
        <Table
          columns={[
            { key: 'claim', header: '主張', width: '300px' },
            { key: 'evidence', header: '証拠', width: '150px' },
            { key: 'level', header: '信頼度', width: '100px' },
          ]}
        >
          <TableRow>
            <TD>0xcd28は攻撃者のメインウォレット</TD>
            <TD>全フローの起点</TD>
            <TD>
              <Confidence level="high" />
            </TD>
          </TableRow>
          <TableRow highlight>
            <TD>0x3137はKuCoinのウォレット</TD>
            <TD>Gas支払元、EOAパターン</TD>
            <TD>
              <Confidence level="high" />
            </TD>
          </TableRow>
          <TableRow>
            <TD>総被害額は約240万ドル</TD>
            <TD>オンチェーンデータ集計</TD>
            <TD>
              <Confidence level="high" />
            </TD>
          </TableRow>
        </Table>
      </Section>

      {/* 12. 調査手法 */}
      <Section id="methodology" title="12. 調査手法" color="blue">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-mono text-white/70 mb-3">データソース</h3>
            <ul className="text-xs text-white/50 space-y-1">
              <li>• Etherscan API（取引履歴）</li>
              <li>• Arbiscan API（Arbitrum取引）</li>
              <li>• BscScan API（BSC取引）</li>
              <li>• Stargate SDK（ブリッジデータ）</li>
              <li>• Aave V3 Subgraph（入金データ）</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-mono text-white/70 mb-3">分析手法</h3>
            <ul className="text-xs text-white/50 space-y-1">
              <li>• グラフ分析（資金フロー）</li>
              <li>• クラスタリング（アドレス関連）</li>
              <li>• 時系列分析（行動パターン）</li>
              <li>• Gas代金支払追跡</li>
            </ul>
          </div>
        </div>
        <div className="mt-6 p-4 bg-white/[0.02] border border-white/5 rounded-sm">
          <h4 className="text-xs font-mono text-white/60 mb-2">証拠保全</h4>
          <p className="text-xs text-white/40">
            全APIレスポンスはSHA256ハッシュで保全. UTCタイムスタンプ付き.
            第三者による再現可能な方法論.
          </p>
        </div>
      </Section>
    </ReportLayout>
  )
}
