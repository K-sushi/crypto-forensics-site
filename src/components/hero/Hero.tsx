import { motion } from 'framer-motion'
import { DecryptText } from '../effects/DecryptText'
import { Button } from '../ui/Button'
import { Terminal } from './Terminal'

const EASE = [0.16, 1, 0.3, 1] as const

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
})

export function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 pt-40 pb-24 md:pt-52 md:pb-32"
      style={{
        background:
          'radial-gradient(ellipse at 20% 50%, rgba(255, 92, 0, 0.06), transparent 60%)',
      }}
    >
      <div className="max-w-content mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div {...fadeUp(0.2)}>
              <div className="flex items-center gap-3 mb-8">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#FF5C00"
                  strokeWidth="1.5"
                  className="w-8 h-8"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r="8" />
                  <path d="M10 2v16M2 10h16M4.5 4.5l11 11M15.5 4.5l-11 11" />
                </svg>
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-orange">
                  Crypto Forensics
                </span>
              </div>
            </motion.div>

            <motion.h1
              {...fadeUp(0.4)}
              className="font-body font-black text-white leading-[0.92] tracking-[-0.04em] mb-8"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
            >
              <DecryptText
                text="匿名の攻撃者を特定し、法的に追い詰める。"
                delay={600}
              />
            </motion.h1>

            <motion.p
              {...fadeUp(0.8)}
              className="text-text-muted text-sm leading-relaxed mb-10 max-w-lg"
            >
              攻撃者のタイムゾーン・認知パターン・CEX接点まで特定し、
              開示請求テンプレート付きの証拠パッケージとして納品。
            </motion.p>

            <motion.div {...fadeUp(1.0)} className="flex flex-wrap gap-4">
              <Button variant="orange" href="#contact">
                無料で相談する
              </Button>
              <Button variant="outline" href="#results">
                調査実績を見る
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.6 }}
            className="hidden lg:block"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
