import { DecryptText } from '../effects/DecryptText'

const stats = [
  { label: 'Tracked_Value', value: '$2.6B+' },
  { label: 'Cases_Resolved', value: '20' },
  { label: 'TX_Processed', value: '13,143' },
  { label: 'Response_Time', value: '48h' },
] as const

export function StatsBar() {
  return (
    <section className="relative z-10 border-t border-border-line">
      <div className="max-w-content mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={stat.label} className="flex flex-col group">
            <span className="text-[9px] font-mono text-text-dim uppercase tracking-[0.2em] mb-2 group-hover:text-text-muted transition-colors">
              {stat.label}
            </span>
            <span className="text-3xl font-body font-light text-white group-hover:text-orange transition-colors">
              <DecryptText text={stat.value} delay={1200 + i * 100} />
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
