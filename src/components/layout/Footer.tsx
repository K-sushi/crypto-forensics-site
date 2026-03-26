export function Footer() {
  return (
    <footer className="py-16 border-t border-border-line">
      <div className="max-w-content mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono uppercase tracking-[0.15em] text-text-dim">
        <span>&copy; 2025-2026 Crypto Forensics</span>
        <div className="flex gap-8">
          <span>本サイトの分析は公開情報に基づくものであり、法的助言ではありません</span>
          <a
            href="https://github.com/K-sushi/crypto-forensics-site"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
