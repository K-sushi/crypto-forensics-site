import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import {
  Fingerprint,
  FileText,
  Scale,
  ArrowRight,
  Search,
  Lock,
  Cpu,
  ShieldCheck,
} from 'lucide-react'

import YeiFinanceReport from './reports/YeiFinanceReport'
import AbracadabraReport from './reports/AbracadabraReport'

const LazyHeroPreview = lazy(() => import('./hero-cards/HeroPreview').then(m => ({ default: m.HeroPreview })))
const LazyHeroSingle = lazy(() => import('./hero-cards/HeroPreview').then(m => ({ default: m.HeroSingle })))
const LazyHeroGallery = lazy(() => import('./HeroGallery').then(m => ({ default: m.HeroGallery })))

/* ═══════════════════════════════════════════════════════════════════════════
   CRYPTO FORENSICS TOOLKIT - V3
   Red-Teaming Improvements Applied:
   - SEO: H1 with primary keyword, Schema.org JSON-LD
   - Accessibility: focus-visible states, ARIA labels, improved contrast
   - Conversion: Enhanced social proof, urgency triggers
   - Security: rel="noopener noreferrer" standardized
════════════════════════════════════════════════════════════════════════════ */

/* ─── SEO: Schema.org JSON-LD Injection ─── */

function SchemaOrg() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Crypto Forensics Toolkit',
      description:
        'ブロックチェーンフォレンジック調査サービス。匿名の攻撃者を特定し、法的に追い詰める。$2.6B+追跡実績、20事例解決。',
      url: 'https://k-sushi.github.io/crypto-forensics-site/',
      logo: 'https://k-sushi.github.io/crypto-forensics-site/logo.png',
      areaServed: 'JP',
      serviceType: 'Blockchain Forensics Investigation',
      priceRange: '$$',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '20',
      },
    }

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '調査にはどのくらいの期間がかかりますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NDA締結後48時間以内に調査を開始。初期トリアージは3-5営業日、完全な特定報告書は2-4週間で納品。',
          },
        },
        {
          '@type': 'Question',
          name: '契約の強要はありますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '一切ありません。初回相談は無料。トリアージ結果を見てから契約を判断いただけます。',
          },
        },
        {
          '@type': 'Question',
          name: 'どのような納品物が受け取れますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '特定報告書、開示請求テンプレート（弁護士用）、SHA256保全済み証拠パッケージ（PDF/CSV/DOCX）。',
          },
        },
      ],
    }

    const script1 = document.createElement('script')
    script1.type = 'application/ld+json'
    script1.text = JSON.stringify(schema)
    document.head.appendChild(script1)

    const script2 = document.createElement('script')
    script2.type = 'application/ld+json'
    script2.text = JSON.stringify(faqSchema)
    document.head.appendChild(script2)

    return () => {
      document.head.removeChild(script1)
      document.head.removeChild(script2)
    }
  }, [])

  return null
}

/* ─── Investigation Spotlight (mouse-following light) ─── */

function InvestigationSpotlight() {
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!ref.current) return
      const r = ref.current.getBoundingClientRect()
      setPos({
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
      })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background: `radial-gradient(circle 520px at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 38%, transparent 78%)`,
      }}
      aria-hidden="true"
    />
  )
}

/* ─── 3D Forensic Structure (CSS layers, scroll-reactive) ─── */

function ForensicStructure({
  scrollProgress,
  activeIndex,
}: {
  scrollProgress: number
  activeIndex: number
}) {
  const [rot, setRot] = useState({ x: 55, z: -45 })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const rx = 55 + (e.clientY / window.innerHeight - 0.5) * 8
      const rz = -45 + (e.clientX / window.innerWidth - 0.5) * 8
      setRot({ x: rx, z: rz })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  const gap = 80 + scrollProgress * 150

  return (
    <div
      className="relative w-full h-full perspective-2000 flex items-center justify-center pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="relative w-72 h-72 transform-style-3d transition-transform duration-1000 ease-out"
        style={{ transform: `rotateX(${rot.x}deg) rotateZ(${rot.z}deg)` }}
      >
        <div
          className="absolute h-[500px] w-[1px] bg-gradient-to-b from-transparent via-white/40 to-transparent left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ transform: 'rotateX(90deg)' }}
        />

        {[2, 1, 0, -1].map((depth, i) => {
          const isActive = activeIndex === i
          return (
            <div
              key={i}
              className={[
                'absolute inset-0 border transition-all duration-700 transform-style-3d overflow-hidden',
                isActive
                  ? 'border-white/60 bg-white/[0.08] shadow-[0_0_50px_rgba(255,255,255,0.1)]'
                  : 'border-white/10 bg-white/[0.01]',
              ].join(' ')}
              style={{ transform: `translateZ(${depth * gap}px)` }}
            >
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                  backgroundSize: '30px 30px',
                }}
              />
              <div
                className={[
                  'absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-white transition-opacity duration-500',
                  isActive ? 'opacity-100 shadow-[0_0_10px_#fff]' : 'opacity-20',
                ].join(' ')}
              />
              <div
                className={[
                  'absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-white transition-opacity duration-500',
                  isActive ? 'opacity-100 shadow-[0_0_10px_#fff]' : 'opacity-20',
                ].join(' ')}
              />
              <div
                className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-scan-y"
                style={{ animationDuration: '4s', animationDelay: `${i * 0.8}s` }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ─── Skip Link for Accessibility ─── */

function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:text-sm focus:font-mono"
    >
      メインコンテンツへスキップ
    </a>
  )
}

/* ─── Main Home Page ─── */

function MainHomePage() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const handler = () => {
      const s = window.scrollY
      const h = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(h > 0 ? s / h : 0)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div className="min-h-screen bg-[#020202] text-[#B8B8B8] font-sans selection:bg-white/20 selection:text-white">
      <SchemaOrg />
      <SkipLink />
      <InvestigationSpotlight />

      {/* ═══ Mobile Top Nav ═══ */}
      <nav
        className="fixed top-0 left-0 w-full h-14 border-b border-white/5 flex md:hidden items-center justify-between px-6 z-50 bg-[#020202]/95 backdrop-blur-md"
        role="navigation"
        aria-label="モバイルナビゲーション"
      >
        <a href="#" className="flex items-center gap-3" aria-label="ホーム">
          <Fingerprint size={20} className="text-white" aria-hidden="true" />
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/60">
            Forensics
          </span>
        </a>
        <a
          href="#contact"
          className="text-[9px] font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          Contact
        </a>
      </nav>

      {/* ═══ Sidebar Nav (desktop only) ═══ */}
      <nav
        className="fixed left-0 top-0 h-full w-24 border-r border-white/5 hidden md:flex flex-col items-center py-12 z-50 bg-[#020202]"
        role="navigation"
        aria-label="メインナビゲーション"
      >
        <a href="#" className="relative mb-24 group" aria-label="ホーム">
          <Fingerprint
            size={28}
            className="text-white group-hover:scale-110 transition-transform"
            aria-hidden="true"
          />
          <div className="absolute -inset-2 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
        <div className="flex-1 flex flex-col gap-12">
          {[
            { href: '#process', label: 'Process' },
            { href: '#evidence', label: 'Archive' },
            { href: '/reports/yei-finance', label: 'Yei Report', isRoute: true },
            { href: '/reports/abracadabra', label: 'Abracadabra', isRoute: true },
          ].map((item) => (
            item.isRoute ? (
              <Link
                key={item.href}
                to={item.href}
                className="text-[10px] font-mono vertical-text tracking-[0.3em] uppercase text-white/40 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="text-[10px] font-mono vertical-text tracking-[0.3em] uppercase text-white/40 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                {item.label}
              </a>
            )
          ))}
        </div>
        <div className="text-[9px] font-mono text-white/30 vertical-text tracking-[0.4em] uppercase">
          Est_2026.03
        </div>
      </nav>

      <main
        id="main-content"
        className="px-6 md:pl-32 md:pr-16 max-w-content mx-auto"
      >
        {/* ═══ HERO = POSTER ═══ */}
        <section
          className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20 md:pt-0"
          aria-labelledby="hero-heading"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 z-10">
              <div className="mb-6 overflow-hidden">
                <span className="text-[11px] font-mono tracking-[0.6em] uppercase text-white/40 animate-fade-in block">
                  Forensic_Intelligence_Lab
                </span>
              </div>

              {/* V3: H1 with primary keyword for SEO */}
              <h1
                id="hero-heading"
                className="font-light text-white leading-[1.05] tracking-tight mb-10 md:mb-16 font-noto"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
              >
                <div className="overflow-hidden">
                  <span
                    className="block translate-y-full animate-slide-up"
                    style={{ animationDelay: '0.1s' }}
                  >
                    ブロックチェーンフォレンジック調査
                  </span>
                </div>
                <div className="overflow-hidden">
                  <span
                    className="block translate-y-full animate-slide-up"
                    style={{ animationDelay: '0.3s' }}
                  >
                    匿名の攻撃者を
                  </span>
                </div>
                <div className="overflow-hidden">
                  <span
                    className="block translate-y-full animate-slide-up text-white/50 italic"
                    style={{ animationDelay: '0.5s' }}
                  >
                    特定し、法的に追い詰める
                  </span>
                </div>
              </h1>

              <div className="flex flex-col md:flex-row items-start md:items-end gap-12 border-l border-white/10 pl-8 ml-2">
                <p className="max-w-md text-lg text-white/70 font-light leading-relaxed">
                  独立系ブロックチェーンフォレンジック調査。TXの癖、バッチサイズの認知、端数移動のタイミングから、攻撃者の「人間性」を再構成し、開示請求テンプレート付きで納品。
                </p>
                <a
                  href="#contact"
                  className="h-14 px-8 border border-white/20 text-[10px] font-mono uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                  aria-label="お問い合わせフォームへ移動"
                >
                  Establish_Contact
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-[600px] hidden lg:block">
              <ForensicStructure
                scrollProgress={scrollProgress}
                activeIndex={activeIndex}
              />
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[8px] font-mono text-white/10 tracking-[0.5em] uppercase">
                Dynamic_Forensic_Model
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Stats Strip (below hero, minimal) ═══ */}
        <section
          className="py-12 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8"
          aria-label="実績サマリー"
        >
          {[
            { label: 'Tracked_Value', value: '$2.6B+' },
            { label: 'Cases_Resolved', value: '20' },
            { label: 'TX_Processed', value: '13,143' },
            { label: 'TTP_Discoveries', value: '24' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col">
              <span className="text-[9px] font-mono text-white/45 uppercase tracking-[0.2em] mb-2">
                {s.label}
              </span>
              <span className="text-3xl font-light text-white">{s.value}</span>
            </div>
          ))}
        </section>

        {/* ═══ SECTION 1: METHODOLOGY (hover → 3D structure) ═══ */}
        <section
          id="process"
          className="py-40 border-t border-white/5"
          aria-labelledby="methodology-heading"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 space-y-8">
              <h2 className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/50">
                01_Methodology
              </h2>
              <h3
                id="methodology-heading"
                className="text-4xl text-white font-light tracking-tight font-noto"
              >
                「事実」を法的武器に変える、
                <br />
                独自のトリアージ。
              </h3>
              <p className="text-white/60 text-sm font-light leading-relaxed">
                Chainalysis や TRM Labs が "Unknown"
                と表示するアドレスの先。そこが調査官の主戦場です。
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-px bg-white/5 border border-white/5 overflow-hidden">
                {[
                  {
                    id: 'TX_BEHAVIOR',
                    icon: <Cpu size={18} aria-hidden="true" />,
                    title: '認知パターン解析',
                    detail:
                      'TX時系列からタイムゾーン推定。変動係数(CV)でヒューマン/ボット分類。バッチサイズ認知パターンをプロファイリング。',
                  },
                  {
                    id: 'CEX_LINK',
                    icon: <Search size={18} aria-hidden="true" />,
                    title: 'CEX/KYC 接点特定',
                    detail:
                      'ミキサー通過後の「静かなデポジット」から実名口座とのリンケージを検出。Yei Finance: block 21,852,793 で KuCoin KYC を捕捉。',
                  },
                  {
                    id: 'LEGAL_PACK',
                    icon: <Lock size={18} aria-hidden="true" />,
                    title: '法的有効性の検証',
                    detail:
                      'SHA256ハッシュ保全。UTCタイムスタンプ。方法論文書化で第三者再現可能。弁護士がそのまま法廷で提出できる品質。',
                  },
                ].map((item, idx) => (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className="group bg-[#020202] p-10 flex items-center justify-between hover:bg-white/[0.02] transition-colors cursor-crosshair focus-within:bg-white/[0.02]"
                    tabIndex={0}
                    role="button"
                    aria-label={`${item.title}: ${item.detail}`}
                  >
                    <div className="flex gap-8 md:gap-12 items-baseline">
                      <span className="text-[9px] font-mono text-white/35">
                        {item.id}
                      </span>
                      <div>
                        <h4 className="text-xl text-white/80 group-hover:text-white group-focus:text-white transition-colors mb-2 tracking-tight flex items-center gap-3">
                          <span className="text-white/35 group-hover:text-white/70 group-focus:text-white/70 transition-colors">
                            {item.icon}
                          </span>
                          {item.title}
                        </h4>
                        <p className="text-sm text-white/55 max-w-sm font-light leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={20}
                      className="text-white/10 group-hover:text-white group-focus:text-white group-hover:translate-x-2 group-focus:translate-x-2 transition-all hidden md:block"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SECTION 2: TRACK RECORD (flat rows, no cards) ═══ */}
        <section
          id="evidence"
          className="py-40 border-t border-white/5"
          aria-labelledby="track-record-heading"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <div className="space-y-4">
              <h2 className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/50">
                02_Track_Record
              </h2>
              <h3
                id="track-record-heading"
                className="text-5xl text-white font-light tracking-tighter font-noto"
              >
                調査で明らかにしたこと
              </h3>
            </div>
            <span className="text-[10px] font-mono text-white/35 uppercase tracking-widest">
              Verified_Analysis_Only — 2024-2026
            </span>
          </div>

          <div className="space-y-px bg-white/5 border border-white/5">
            {[
              { name: 'Bybit', type: 'Lazarus Group', amount: '$1.5B', finding: '10,000 ETH × 41 均一分散 — 新TTP', date: '2025.02', report: null },
              { name: 'Euler Finance', type: 'Full Recovery', amount: '$197M', finding: '23日で100%返還 — 交渉プロセス全解析', date: '2023.03', report: null },
              { name: 'Curve Finance', type: 'MEV Rescue', amount: '$70M', finding: 'MEVボットが$52M救出 — ホワイトハットMEV', date: '2023.07', report: null },
              { name: 'Abracadabra', type: 'Obfuscation', amount: '$13M', finding: 'TC制裁解除4日後のタイミング相関', date: '2025.03', report: '/reports/abracadabra' },
              { name: 'Yei Finance', type: 'Serial Exploit', amount: '$2.4M', finding: 'KuCoin KYC リンケージ — subpoena直結', date: '2024.12', report: '/reports/yei-finance' },
            ].map((c) => (
              <article
                key={c.name}
                className="group bg-[#020202] p-5 md:p-8 hover:bg-white/[0.02] transition-all"
                tabIndex={0}
              >
                {/* Mobile: stacked */}
                <div className="flex items-baseline justify-between mb-1 md:mb-0">
                  <div className="flex items-baseline gap-3">
                    {c.report ? (
                      <Link to={c.report} className="text-white font-light text-base md:text-lg tracking-tight hover:underline">
                        {c.name}
                      </Link>
                    ) : (
                      <span className="text-white font-light text-base md:text-lg tracking-tight">
                        {c.name}
                      </span>
                    )}
                    <span className="text-[10px] font-mono text-white/40 uppercase">
                      {c.type}
                    </span>
                  </div>
                  <span className="font-mono text-sm text-white/60">{c.amount}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-mono text-white/55 leading-relaxed">
                    {c.finding}
                  </span>
                  <span className="text-[10px] font-mono text-white/35 ml-4 shrink-0">
                    {c.date}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="text-[11px] font-mono text-white/45 mt-6 text-center">
            全20事例 ($2.6B+) の詳細分析は note.com マガジンで連載中
          </p>

          {/* V3: Enhanced CTA Banner after Results */}
          <div className="mt-16 py-12 border border-white/10 text-center bg-white/[0.01]">
            <div className="flex items-center justify-center gap-2 mb-4">
              <ShieldCheck size={20} className="text-white/60" aria-hidden="true" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                Time-Critical Evidence
              </span>
            </div>
            <p className="text-white/70 text-sm mb-6 font-light max-w-md mx-auto">
              CEXのログ保持期間には限りがあります。
              <strong className="text-white"> 早期の調査開始</strong>が回収可能性を左右します。
            </p>
            <a
              href="#contact"
              className="inline-block h-14 px-10 border-2 border-white/30 text-[10px] font-mono uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all leading-[3.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              無料相談を予約する
            </a>
            <p className="text-[10px] font-mono text-white/35 mt-4">
              初回相談無料 ・ 契約強要なし ・ NDA対応
            </p>
          </div>
        </section>

        {/* ═══ SECTION 3: DELIVERABLES (flat 2-col, no cards) ═══ */}
        <section
          className="py-40 border-t border-white/5"
          aria-labelledby="deliverables-heading"
        >
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="space-y-4">
              <h2 className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/50">
                03_Deliverables
              </h2>
              <h3
                id="deliverables-heading"
                className="text-6xl text-white font-light tracking-tighter italic font-noto"
              >
                The Package.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border-y border-white/10">
            <article className="bg-[#020202] py-24 md:pr-12 group" tabIndex={0}>
              <div className="mb-12 opacity-30 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
                <FileText size={48} strokeWidth={1} className="text-white" aria-hidden="true" />
              </div>
              <h4 className="text-2xl text-white mb-6 tracking-tight font-noto">
                特定報告書 & 開示請求テンプレート
              </h4>
              <p className="text-white/65 leading-relaxed font-light mb-8 max-w-sm">
                どのCEXに、どのblock番号で、どのTXがKYCに直結するか。弁護士がレターヘッドを追加するだけで送付可能な開示請求ドラフト。
              </p>
              <div className="h-px w-full bg-white/10 group-hover:bg-white/40 group-focus:bg-white/40 transition-colors" />
            </article>

            <article className="bg-[#020202] py-24 md:pl-12 group" tabIndex={0}>
              <div className="mb-12 opacity-30 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
                <Scale size={48} strokeWidth={1} className="text-white" aria-hidden="true" />
              </div>
              <h4 className="text-2xl text-white mb-6 tracking-tight font-noto">
                SHA256保全済み証拠パッケージ
              </h4>
              <p className="text-white/65 leading-relaxed font-light mb-8 max-w-sm">
                全APIレスポンスをハッシュ化。UTCタイムスタンプ。方法論文書化で第三者再現可能。PDF +
                CSV + DOCXで納品。
              </p>
              <div className="h-px w-full bg-white/10 group-hover:bg-white/40 group-focus:bg-white/40 transition-colors" />
            </article>
          </div>
        </section>

        {/* ═══ SECTION 4: RESEARCH / SOCIAL PROOF ═══ */}
        <section
          id="research"
          className="py-40 border-t border-white/5"
          aria-labelledby="research-heading"
        >
          <div className="space-y-4 mb-16">
            <h2 className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/50">
              04_Published_Research
            </h2>
            <h3 id="research-heading" className="text-4xl text-white font-light tracking-tight font-noto">
              公開リサーチ
            </h3>
            <p className="text-white/55 text-sm font-light">
              note.com にて20事例の詳細分析を連載中。法律事務所・セキュリティ研究者向け。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: 'ラザルスの足跡',
                desc: '$19.4億の追跡。Bybit, WazirX 他6事例。行動パターン・TTPの進化を分析。',
                count: 6,
              },
              {
                title: '資金回収プレイブック',
                desc: 'Euler 100%返還からPrisma矛盾まで、5つの回収パターンを解剖。',
                count: 5,
              },
              {
                title: 'DeFi 攻撃の深層',
                desc: 'atInverseBrahクラスターの謎。オラクル操作、空マーケット攻撃。',
                count: 5,
              },
              {
                title: '異形の攻撃',
                desc: '開発者の裏切り、プロトコル身代金要求。分類不能な攻撃ベクトル。',
                count: 3,
              },
            ].map((m) => (
              <article key={m.title} className="border-l border-white/10 pl-8 group" tabIndex={0}>
                <div className="flex items-baseline justify-between mb-3">
                  <h4 className="text-lg text-white/80 group-hover:text-white group-focus:text-white transition-colors font-noto">
                    {m.title}
                  </h4>
                  <span className="text-[10px] font-mono text-white/40 ml-4">
                    {m.count} articles
                  </span>
                </div>
                <p className="text-sm text-white/55 font-light leading-relaxed">
                  {m.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <a
              href="https://note.com/k_web3_forensics/magazine"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 inline-flex items-center gap-2"
            >
              note.com で読む
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* ═══ FAQ Section (V3: Added for SEO + Conversion) ═══ */}
        <section className="py-40 border-t border-white/5" aria-labelledby="faq-heading">
          <div className="space-y-4 mb-16">
            <h2 className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/50">
              05_FAQ
            </h2>
            <h3 id="faq-heading" className="text-4xl text-white font-light tracking-tight font-noto">
              よくある質問
            </h3>
          </div>

          <div className="space-y-px border border-white/5 bg-white/5">
            {[
              {
                q: '調査にはどのくらいの期間がかかりますか？',
                a: 'NDA締結後48時間以内に調査を開始。初期トリアージは3-5営業日、完全な特定報告書は2-4週間で納品いたします。',
              },
              {
                q: '契約の強要はありますか？',
                a: '一切ありません。初回相談は無料。トリアージ結果を見てから契約を判断いただけます。リスクなしで調査の価値を確認できます。',
              },
              {
                q: 'どのような支払い方法に対応していますか？',
                a: '銀行振込（円/ドル）、USDC/USDT（主要チェーン対応）でのお支払いが可能です。分割払いにも柔軟に対応いたします。',
              },
              {
                q: '情報の機密性はどう保護されますか？',
                a: '全調査でNDA締結。通信はPGP暗号化対応。証拠データはSHA256ハッシュで保全。第三者への情報開示は一切行いません。',
              },
            ].map((item, i) => (
              <article
                key={i}
                className="bg-[#020202] p-8 group"
                itemScope
                itemType="https://schema.org/Question"
              >
                <h4
                  className="text-white/90 text-lg mb-4 font-noto group-hover:text-white transition-colors"
                  itemProp="name"
                >
                  {item.q}
                </h4>
                <p
                  className="text-white/55 text-sm leading-relaxed"
                  itemProp="acceptedAnswer"
                  itemScope
                  itemType="https://schema.org/Answer"
                >
                  <span itemProp="text">{item.a}</span>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ CTA (Minimalist) ═══ */}
        <section
          id="contact"
          className="py-32 md:py-64"
          aria-labelledby="contact-heading"
        >
          <div className="max-w-2xl mx-auto space-y-12 text-center">
            <h2
              id="contact-heading"
              className="text-4xl text-white font-light tracking-tight leading-snug font-noto"
            >
              「追跡」を「特定」へ昇華させる。
              <br />
              <span className="text-white/50 italic">
                機密性の高い初期相談から開始します。
              </span>
            </h2>
            <p className="text-[11px] font-mono text-white/45 max-w-sm mx-auto leading-relaxed">
              初回相談は無料。契約の強要は一切ありません。NDA締結後48h以内に調査開始。
            </p>
          </div>

          <form
            action="https://formspree.io/f/xjgpbaay"
            method="POST"
            className="max-w-lg mx-auto mt-16 space-y-6"
            aria-label="お問い合わせフォーム"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="sr-only">
                  お名前
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="お名前"
                  required
                  autoComplete="name"
                  className="w-full bg-transparent border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/30 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">
                  メールアドレス
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="メールアドレス"
                  required
                  autoComplete="email"
                  className="w-full bg-transparent border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/30 transition-colors"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="sr-only">
                インシデントの概要
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="インシデントの概要（任意）"
                rows={4}
                className="w-full bg-transparent border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/30 transition-colors resize-none"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                type="submit"
                className="group relative text-[10px] font-mono uppercase tracking-[0.4em] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
              >
                <span className="relative z-10 px-12 py-6 border border-white/20 inline-block group-hover:bg-white group-focus:bg-white group-hover:text-black group-focus:text-black transition-all duration-500">
                  送信する
                </span>
                <span className="absolute -inset-4 bg-white/5 blur-2xl opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity" />
              </button>
              <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">
                PGP暗号化メールにも対応
              </span>
            </div>
          </form>
        </section>
      </main>

      {/* ═══ Mobile Sticky CTA ═══ */}
      <div
        className="fixed bottom-0 left-0 w-full md:hidden z-50 bg-[#020202]/95 backdrop-blur-md border-t border-white/10 px-6 py-3"
        role="complementary"
        aria-label="お問い合わせ"
      >
        <a
          href="#contact"
          className="block w-full text-center py-3 bg-white text-black text-[10px] font-mono font-bold uppercase tracking-widest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          無料相談を予約する
        </a>
      </div>

      {/* ═══ Footer ═══ */}
      <footer className="px-6 md:pl-32 md:pr-16 py-20 pb-28 md:pb-20 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-mono tracking-widest text-white/35 uppercase">
          <div className="flex gap-12">
            <span>&copy; 2025-2026 Crypto_Forensics</span>
            <span>All_Evidence_SHA256_Protected</span>
          </div>
          <div className="flex gap-12">
            <a
              href="/crypto-forensics-site/pgp-public-key.asc"
              className="hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              PGP_Public_Key
            </a>
            <a
              href="https://github.com/K-sushi/crypto-forensics-site"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* ─── App with Routing ─── */

export default function App() {
  return (
    <BrowserRouter basename="/crypto-forensics-site">
      <Routes>
        <Route path="/" element={<MainHomePage />} />
        <Route path="/reports/yei-finance" element={<YeiFinanceReport />} />
        <Route path="/reports/abracadabra" element={<AbracadabraReport />} />
        {import.meta.env.DEV && (
          <>
            <Route path="/hero-preview" element={<Suspense fallback={null}><LazyHeroPreview /></Suspense>} />
            <Route path="/hero-gallery" element={<Suspense fallback={null}><LazyHeroGallery /></Suspense>} />
            <Route path="/hero-preview/:id" element={<Suspense fallback={null}><LazyHeroSingle /></Suspense>} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  )
}
