import { SectionMarker } from '../ui/SectionMarker'
import { ScrollReveal } from '../effects/ScrollReveal'
import { Button } from '../ui/Button'
import { featuredCases, portfolioStats } from '../../data/cases'

const categoryColor: Record<string, string> = {
  Lazarus: 'text-red-400',
  DeFi: 'text-blue-400',
  Recovery: 'text-green',
}

const processSteps = [
  { num: '01', title: 'ヒアリング', desc: 'NDA締結。インシデント概要確認。調査スコープを合意し24h以内に見積提示。' },
  { num: '02', title: '資金追跡', desc: 'クロスチェーン資金フロー再構成。ブリッジデコード、ミキサー分析。全データSHA256保全。' },
  { num: '03', title: 'プロファイリング', desc: 'タイムゾーン推定。CV分析でヒューマン/ボット分類。CEX deposit痕跡、クロスインシデント相関。' },
  { num: '04', title: 'レポート納品', desc: '信頼度レーティング付き調査レポート。回収可能性トリアージ。開示請求テンプレートをセット納品。' },
] as const

export function TrackRecord() {
  return (
    <section
      id="results"
      className="relative z-10 py-24 md:py-32"
      style={{
        background:
          'radial-gradient(ellipse at 80% 20%, rgba(255, 92, 0, 0.04), transparent 50%)',
      }}
    >
      <div className="max-w-content mx-auto px-6">
        <ScrollReveal>
          <SectionMarker label="TRACK RECORD" />
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <h2
              className="font-body font-black text-white leading-[1.1] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              調査で明らかにしたこと
            </h2>
            <div className="flex gap-6">
              {portfolioStats.map((s) => (
                <div key={s.label} className="text-center">
                  <span className="block text-xl font-body font-bold text-orange">
                    {s.value}
                  </span>
                  <span className="text-[9px] font-mono text-text-dim uppercase tracking-wider">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="space-y-px mb-20">
          {featuredCases.map((c, i) => (
            <ScrollReveal key={c.id} delay={i * 0.08}>
              <div className="group grid grid-cols-1 md:grid-cols-[1fr_120px_100px_1fr_80px] gap-4 md:gap-6 p-6 bg-surface hover:bg-white/[0.03] transition-all items-center border-b border-border-line">
                <div>
                  <span className="text-white font-body font-medium text-base">
                    {c.name}
                  </span>
                  <span className="ml-3 text-[10px] font-mono text-text-dim uppercase">
                    {c.protocol}
                  </span>
                </div>
                <span className="font-mono text-sm text-white/80">{c.amount}</span>
                <span className={`text-[10px] font-mono uppercase ${categoryColor[c.category] ?? 'text-text-muted'}`}>
                  {c.category}
                </span>
                <span className="text-[11px] font-mono text-text-muted leading-relaxed">
                  {c.keyFinding}
                </span>
                <span className="text-[10px] font-mono text-text-dim text-right">
                  {c.date}
                </span>
              </div>

              <div className="hidden group-hover:block bg-surface/50 px-6 py-4 border-b border-border-line">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {c.details.map((d) => (
                    <div key={d} className="flex items-start gap-2 text-[11px] font-mono text-text-muted">
                      <span className="text-orange mt-1 shrink-0">{'>'}</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[11px] font-mono text-text-dim mb-4">
              全20事例の詳細分析は note.com マガジンで連載中
            </p>
            <Button variant="link" href="#research">
              リサーチ記事を読む
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="border-t border-border-line pt-16">
            <h3 className="font-body font-bold text-white text-xl mb-10 tracking-tight">
              ご依頼から納品まで
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {processSteps.map((step) => (
                <div key={step.num}>
                  <span className="text-[10px] font-mono font-bold text-orange mb-2 block">
                    {step.num}
                  </span>
                  <h4 className="font-body font-bold text-white text-sm mb-2">
                    {step.title}
                  </h4>
                  <p className="text-[11px] font-mono text-text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
