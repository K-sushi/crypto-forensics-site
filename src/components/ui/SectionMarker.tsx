interface SectionMarkerProps {
  readonly label: string
}

export function SectionMarker({ label }: SectionMarkerProps) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="w-1.5 h-1.5 rounded-full bg-orange animate-marker-pulse" />
      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-orange">
        {label}
      </span>
    </div>
  )
}
