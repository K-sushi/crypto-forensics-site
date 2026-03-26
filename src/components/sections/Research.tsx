import { SectionMarker } from '../ui/SectionMarker'
import { ScrollReveal } from '../effects/ScrollReveal'
import { Button } from '../ui/Button'

const magazines = [
  {
    title: 'ラザルスの足跡',
    desc: '北朝鮮 Lazarus Group による $19.4億の追跡。Bybit $15億、WazirX $2.35億 他6事例。行動パターン・TTP の進化を分析。',
    count: 6,
  },
  {
    title: '資金回収プレイブック',
    desc: 'ハッキング資金はどう返還されるか。Euler 100%返還からPrisma矛盾まで、5つの回収パターンを解剖。',
    count: 5,
  },
  {
    title: 'DeFi 攻撃の深層',
    desc: 'スマートコントラクト脆弱性と atInverseBrah クラスターの謎。オラクル操作、リエントランシー、空マーケット攻撃。',
    count: 5,
  },
  {
    title: '異形の攻撃',
    desc: '開発者の裏切り、プロトコル身代金要求。従来のハッキング分類に収まらない攻撃ベクトル。',
    count: 3,
  },
] as const

export function Research() {
  return (
    <section
      id="research"
      className="relative z-10 bg-white py-24 md:py-32"
    >
      <div className="max-w-content mx-auto px-6">
        <ScrollReveal>
          <SectionMarker label="PUBLISHED RESEARCH" />
          <h2
            className="font-body font-black text-[#111] leading-[1.1] tracking-[-0.03em] mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            公開リサーチ
          </h2>
          <p className="text-[#666] text-sm leading-relaxed max-w-xl mb-16">
            note.com にて20事例の詳細分析を連載中。法律事務所・セキュリティ研究者向け。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {magazines.map((m, i) => (
            <ScrollReveal key={m.title} delay={i * 0.1}>
              <div className="border-l-2 border-orange pl-6 py-2">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-body font-bold text-[#111] text-base">
                    {m.title}
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-orange shrink-0 ml-4">
                    {m.count} articles
                  </span>
                </div>
                <p className="text-[#666] text-[12px] font-mono leading-relaxed">
                  {m.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center">
            <Button
              variant="link"
              href="https://note.com/k_web3_forensics/magazine"
              external
              className="text-orange"
            >
              note.com で読む
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
