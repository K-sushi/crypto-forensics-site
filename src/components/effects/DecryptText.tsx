import { useEffect, useRef, useState } from 'react'

interface DecryptTextProps {
  readonly text: string
  readonly delay?: number
  readonly className?: string
  readonly active?: boolean
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'

export function DecryptText({
  text,
  delay = 0,
  className = '',
  active = true,
}: DecryptTextProps) {
  const [display, setDisplay] = useState(() =>
    active ? text.replace(/./g, '•') : text,
  )
  const rafRef = useRef<number>(0)
  const startRef = useRef<number>(0)

  useEffect(() => {
    if (!active) return

    const timeout = window.setTimeout(() => {
      startRef.current = performance.now()

      const animate = (now: number) => {
        const elapsed = now - startRef.current
        const duration = text.length * 40
        const progress = Math.min(elapsed / duration, 1)
        const resolved = Math.floor(progress * text.length)

        const result = text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '\n') return char
            if (index < resolved) return text[index]
            if (text.charCodeAt(index) > 127) {
              return index < resolved + 2 ? text[index] : '•'
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')

        setDisplay(result)

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(animate)
        }
      }

      rafRef.current = requestAnimationFrame(animate)
    }, delay)

    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(rafRef.current)
    }
  }, [active, delay, text])

  return <span className={className}>{active ? display : text}</span>
}
