import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionMarker } from '../ui/SectionMarker'
import { ScrollReveal } from '../effects/ScrollReveal'
import { Button } from '../ui/Button'

const faqs = [
  {
    q: '費用はどのくらいですか？',
    a: 'プロジェクトベースの固定料金制。案件の規模に応じて見積を提示。初回相談は無料。見積は NDA 締結・スコープ合意後 24h 以内。',
  },
  {
    q: '調査期間は？',
    a: 'NDA 締結後 48h 以内に開始。単一チェーンで 1〜2 週間、マルチチェーン・シリアル犯行で 2〜4 週間。中間報告は週次。',
  },
  {
    q: 'レポートは裁判で使えますか？',
    a: '法的証拠基準を意識した設計。SHA256 保全、UTC タイムスタンプ、方法論文書化で第三者再現可能。最終的な証拠能力の判断は管轄裁判所と担当弁護士に委ねられます。',
  },
] as const

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-border-line">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-4 text-left group"
      >
        <span className="text-sm font-mono text-text-main group-hover:text-white transition-colors">
          {q}
        </span>
        <span className="text-text-dim text-lg ml-4 shrink-0 transition-transform duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          +
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-[12px] font-mono text-text-muted leading-relaxed pb-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 py-24 md:py-32 border-t-2 border-orange"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(255, 92, 0, 0.08), transparent 50%)',
      }}
    >
      <div className="max-w-content mx-auto px-6">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center mb-16">
            <SectionMarker label="CONTACT" />
            <h2
              className="font-body font-black text-white leading-[1.1] tracking-[-0.03em] mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              まずはご相談ください。
            </h2>
            <p className="text-text-muted text-sm leading-relaxed mb-10">
              初回相談は無料です。インシデントの概要をお聞きし、「調査する価値があるか」を率直にお伝えします。
              守秘義務契約 (NDA) は初回で締結可能。24h以内に返信。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="orange" href="mailto:forensics@example.com">
                無料で相談する
              </Button>
              <Button
                variant="outline"
                href="/crypto-forensics-site/pgp-public-key.asc"
              >
                PGP 公開鍵
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="max-w-xl mx-auto">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-text-dim mb-6">
              FAQ
            </h3>
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
