type ButtonVariant = 'orange' | 'outline' | 'link'

interface ButtonProps {
  readonly variant: ButtonVariant
  readonly href: string
  readonly children: React.ReactNode
  readonly external?: boolean
  readonly className?: string
}

const variantStyles: Record<ButtonVariant, string> = {
  orange: [
    'bg-orange text-white',
    'hover:bg-orange-hover',
    'animate-cta-pulse',
    'px-7 py-3.5',
  ].join(' '),
  outline: [
    'bg-transparent text-text-muted',
    'border border-border-line',
    'hover:text-orange hover:border-orange',
    'px-7 py-3.5',
  ].join(' '),
  link: [
    'bg-transparent text-orange',
    'hover:text-orange-hover',
    'px-0 py-0',
    'after:content-["_→"]',
  ].join(' '),
}

export function Button({
  variant,
  href,
  children,
  external,
  className = '',
}: ButtonProps) {
  return (
    <a
      href={href}
      className={[
        'inline-block font-mono text-[11px] font-bold uppercase tracking-[0.1em]',
        'transition-all duration-300',
        variantStyles[variant],
        className,
      ].join(' ')}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
