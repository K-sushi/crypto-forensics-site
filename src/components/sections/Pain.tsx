import { SectionMarker } from '../ui/SectionMarker'
import { ScrollReveal } from '../effects/ScrollReveal'

const problems = [
  {
    num: '01',
    title: 'ツールの出力と法的アクションが接続しない',
    body: 'Chainalysis の資金フロー図は手元にある。しかし「誰が」「どの法域で」「どの CEX に開示請求すべきか」の判断材料が不足している。弁護士が必要としているのはフロー図ではなく、開示請求先の具体名・根拠となるオンチェーンデータ・すぐ送れるテンプレートです。',
  },
  {
    num: '02',
    title: '攻撃者が匿名のまま、人間に辿り着けない',
    body: 'Tornado Cash やブリッジで資金が分散され、追跡が途切れた。しかし取引データには「誰が」を示す痕跡が残っている — TX のタイミング、バッチサイズの癖、微小な端数、CEX への deposit。行動心理学的な分析がなければ、アドレスの先にいる人間には辿り着けません。',
  },
  {
    num: '03',
    title: '時間を失えば、証拠が消える',
    body: 'CertiK、Halborn、SlowMist — いずれも 2〜4 週間のキュー待ち。その間に攻撃者は資金を移動し続ける。CEX のログ保持期間には限りがあり、暗号資産フォレンジックは時間との勝負であり、大手ファームのキューに並ぶ余裕はありません。',
  },
] as const

export function Pain() {
  return (
    <section
      id="pain"
      className="relative z-10 bg-white py-24 md:py-32"
    >
      <div className="max-w-content mx-auto px-6">
        <ScrollReveal>
          <SectionMarker label="CHALLENGES" />
          <h2
            className="font-body font-black text-[#111] leading-[1.1] tracking-[-0.03em] mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            追跡の断絶。証拠の不備。停滞する回収。
          </h2>
          <p className="text-[#666] text-sm leading-relaxed max-w-xl mb-16">
            暗号資産の盗難・エクスプロイト案件を受任した法律事務所が直面する、3つの構造的な壁。
          </p>
        </ScrollReveal>

        <div className="space-y-12">
          {problems.map((p, i) => (
            <ScrollReveal key={p.num} delay={i * 0.1}>
              <div className="flex gap-6 items-start">
                <span className="text-[10px] font-mono font-bold text-orange mt-1 shrink-0">
                  {p.num}
                </span>
                <div>
                  <h3 className="font-body font-bold text-[#111] text-lg mb-2">
                    {p.title}
                  </h3>
                  <p className="text-[#666] text-sm leading-relaxed max-w-2xl">
                    {p.body}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
