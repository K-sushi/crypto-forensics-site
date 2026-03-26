import { useState, useEffect, useRef } from 'react'
import { terminalEntries, terminalFooter } from '../../data/terminal-entries'

export function Terminal() {
  const [visibleEntries, setVisibleEntries] = useState(0)
  const [footerText, setFooterText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const timerRef = useRef<number>(0)

  useEffect(() => {
    let step = 0
    const totalEntries = terminalEntries.length

    const tick = () => {
      if (step <= totalEntries) {
        setVisibleEntries(step)
        step++
        timerRef.current = window.setTimeout(tick, 400)
      } else {
        let charIdx = 0
        const typeChar = () => {
          if (charIdx <= terminalFooter.length) {
            setFooterText(terminalFooter.slice(0, charIdx))
            charIdx++
            timerRef.current = window.setTimeout(typeChar, 30)
          }
        }
        timerRef.current = window.setTimeout(typeChar, 200)
      }
    }

    timerRef.current = window.setTimeout(tick, 800)

    const cursorInterval = setInterval(
      () => setShowCursor((prev) => !prev),
      500,
    )

    return () => {
      clearTimeout(timerRef.current)
      clearInterval(cursorInterval)
    }
  }, [])

  return (
    <div className="corner-brackets bg-surface/80 backdrop-blur-[20px] border border-border-line p-6">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border-line">
        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.15em] text-orange">
          {'>>'} LIVE ANALYSIS
        </span>
        <div className="flex gap-3 text-[9px] font-mono uppercase tracking-wider">
          {['Findings', 'Evidence', 'Profile'].map((tab, i) => (
            <span
              key={tab}
              className={i === 0 ? 'text-white' : 'text-text-dim'}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3 text-[11px] font-mono">
        {terminalEntries.map((entry, i) => (
          <div
            key={entry.key}
            className={[
              'flex gap-4 transition-opacity duration-300',
              i < visibleEntries ? 'opacity-100' : 'opacity-0',
            ].join(' ')}
          >
            <span className="text-text-dim min-w-[100px]">{entry.key}:</span>
            <span
              className={
                entry.status === 'green'
                  ? 'text-green animate-status-pulse font-bold'
                  : entry.status === 'accent'
                    ? 'text-white'
                    : 'text-text-main'
              }
            >
              {entry.value}
            </span>
          </div>
        ))}
      </div>

      {footerText && (
        <div className="mt-4 pt-3 border-t border-border-line">
          <span className="text-[11px] font-mono text-green font-bold">
            {footerText}
          </span>
          <span
            className={[
              'inline-block w-2 h-4 bg-green ml-0.5 align-middle',
              showCursor ? 'opacity-100' : 'opacity-0',
            ].join(' ')}
          />
        </div>
      )}
    </div>
  )
}
