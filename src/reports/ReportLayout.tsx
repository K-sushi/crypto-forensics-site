import { type ReactNode } from 'react'
import { Fingerprint, ArrowLeft } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   Report Layout - V3 Dark Theme
   共通レイアウトコンポーネント
════════════════════════════════════════════════════════════════════════════ */

interface SectionProps {
  id: string
  title: string
  color?: 'red' | 'blue' | 'purple' | 'amber' | 'green' | 'gray'
  children: ReactNode
}

export function Section({ id, title, color = 'gray', children }: SectionProps) {
  const colorClasses = {
    red: 'border-l-red-500',
    blue: 'border-l-blue-500',
    purple: 'border-l-purple-500',
    amber: 'border-l-amber-500',
    green: 'border-l-emerald-500',
    gray: 'border-l-white/30',
  }

  return (
    <section
      id={id}
      className="bg-[#020202] border border-white/5 rounded-sm mb-6 overflow-hidden"
    >
      <h2
        className={`text-sm font-mono tracking-wider uppercase px-6 py-4 border-l-4 ${colorClasses[color]} text-white/90 bg-white/[0.02]`}
      >
        {title}
      </h2>
      <div className="p-6">{children}</div>
    </section>
  )
}

/* ─── Table ─── */

interface TableColumn {
  key: string
  header: string
  width?: string
}

interface TableProps {
  columns: TableColumn[]
  children: ReactNode
}

export function Table({ columns, children }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs font-mono">
        <thead>
          <tr className="bg-white/5">
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className="px-4 py-3 text-left text-white/60 uppercase tracking-wider font-medium border-b border-white/5"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">{children}</tbody>
      </table>
    </div>
  )
}

interface TableRowProps {
  highlight?: boolean
  children: ReactNode
}

export function TableRow({ highlight, children }: TableRowProps) {
  return (
    <tr
      className={`transition-colors ${
        highlight
          ? 'bg-amber-500/5 hover:bg-amber-500/10'
          : 'hover:bg-white/[0.02]'
      }`}
    >
      {children}
    </tr>
  )
}

interface TableCellProps {
  width?: string
  className?: string
  rowSpan?: number
  children: ReactNode
}

export function TD({ width, className = '', rowSpan, children }: TableCellProps) {
  return (
    <td style={{ width }} rowSpan={rowSpan} className={`px-4 py-3 text-white/70 ${className}`}>
      {children}
    </td>
  )
}

/* ─── Badges ─── */

export function Badge({
  children,
  variant = 'default',
}: {
  children: ReactNode
  variant?: 'default' | 'critical' | 'high' | 'medium' | 'low' | 'discovery'
}) {
  const variants = {
    default: 'bg-white/10 text-white/60',
    critical: 'bg-red-500/20 text-red-400',
    high: 'bg-orange-500/20 text-orange-400',
    medium: 'bg-amber-500/20 text-amber-400',
    low: 'bg-gray-500/20 text-gray-400',
    discovery: 'bg-amber-600/20 text-amber-300',
  }

  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${variants[variant]}`}
    >
      {children}
    </span>
  )
}

/* ─── Confidence Indicator ─── */

export function Confidence({
  level,
}: {
  level: 'high' | 'medium-high' | 'medium' | 'low-medium' | 'low'
}) {
  const colors = {
    high: 'text-emerald-400',
    'medium-high': 'text-lime-400',
    medium: 'text-amber-400',
    'low-medium': 'text-orange-400',
    low: 'text-red-400',
  }

  const labels = {
    high: 'HIGH',
    'medium-high': 'MED-HIGH',
    medium: 'MEDIUM',
    'low-medium': 'LOW-MED',
    low: 'LOW',
  }

  return (
    <span className={`font-bold text-xs ${colors[level]}`}>
      {labels[level]}
    </span>
  )
}

/* ─── Percentage Bar ─── */

export function PercentBar({
  value,
  color = 'blue',
}: {
  value: number
  color?: 'blue' | 'red' | 'amber' | 'green' | 'purple'
}) {
  const colors = {
    blue: 'bg-blue-500',
    red: 'bg-red-500',
    amber: 'bg-amber-500',
    green: 'bg-emerald-500',
    purple: 'bg-purple-500',
  }

  return (
    <div className="flex items-center gap-3">
      <div
        className={`h-3 rounded-sm ${colors[color]}`}
        style={{ width: `${Math.min(value, 100) * 2}px` }}
      />
      <span className="text-xs text-white/60 font-mono">{value}%</span>
    </div>
  )
}

/* ─── Priority List ─── */

interface PriorityItemProps {
  priority: 'critical' | 'high' | 'medium' | 'low'
  children: ReactNode
}

export function PriorityItem({ priority, children }: PriorityItemProps) {
  const borderColors = {
    critical: 'border-l-red-500 bg-red-500/5',
    high: 'border-l-orange-500 bg-orange-500/5',
    medium: 'border-l-amber-500 bg-amber-500/5',
    low: 'border-l-gray-500',
  }

  return (
    <li
      className={`px-4 py-3 border-l-2 ${borderColors[priority]} text-sm text-white/70`}
    >
      {children}
    </li>
  )
}

/* ─── Address Display ─── */

export function Address({ children }: { children: string }) {
  return (
    <code className="text-[10px] text-white/50 break-all font-mono">
      {children}
    </code>
  )
}

/* ─── Glossary Box ─── */

export function GlossaryBox({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="bg-blue-500/5 border border-blue-500/20 rounded-sm p-4 my-4">
      <h4 className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
        {title}
      </h4>
      <p className="text-sm text-blue-300/80 leading-relaxed">{children}</p>
    </div>
  )
}

/* ─── Why Box (法的意義) ─── */

export function WhyBox({
  title = '法的意義',
  children,
}: {
  title?: string
  children: ReactNode
}) {
  return (
    <div className="bg-amber-500/5 border-l-4 border-amber-500 rounded-r-sm p-4 my-4">
      <h4 className="text-xs font-bold text-amber-400 mb-2">{title}</h4>
      <p className="text-sm text-amber-300/80 leading-relaxed">{children}</p>
    </div>
  )
}

/* ─── Main Layout ─── */

interface ReportLayoutProps {
  title: string
  subtitle?: string
  classification?: string
  navItems: { href: string; label: string }[]
  children: ReactNode
}

export default function ReportLayout({
  title,
  subtitle,
  classification = 'CONFIDENTIAL — FORENSIC INVESTIGATION',
  navItems,
  children,
}: ReportLayoutProps) {
  return (
    <div className="min-h-screen bg-[#020202] text-[#B8B8B8] font-sans selection:bg-white/20 selection:text-white">
      {/* Header */}
      <header className="bg-[#020202] border-b-4 border-red-500 px-6 md:px-10 py-8">
        <div className="max-w-6xl mx-auto">
          <a
            href="/crypto-forensics-site/"
            className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white/60 mb-4 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Main
          </a>
          <h1 className="text-xl md:text-2xl font-light text-white tracking-tight mb-2 font-noto">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-white/50 font-mono">{subtitle}</p>
          )}
          <div className="inline-block bg-red-500 text-white px-3 py-1 rounded-sm text-[10px] font-mono uppercase tracking-widest mt-4">
            {classification}
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-white/5 bg-[#020202] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-4">
          <h2 className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-3">
            Contents
          </h2>
          <ul className="columns-2 md:columns-4 gap-x-6 gap-y-1 text-xs font-mono">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-white/40 hover:text-white transition-colors block py-0.5"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 md:px-10 py-10">{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 md:px-10 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-mono text-white/30 uppercase tracking-widest">
          <div className="flex items-center gap-3">
            <Fingerprint size={14} className="text-white/40" />
            <span>Crypto_Forensics_Toolkit</span>
          </div>
          <div className="flex gap-8">
            <span>All_Evidence_SHA256_Protected</span>
            <span>© 2025-2026</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
