import Link from 'next/link'
import Image from 'next/image'
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch'

const linkClass =
  'rounded-md px-2 py-1 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50'

export function DocsHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/85">
      <div className="container mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4">
        <div className="flex shrink-0 items-center gap-6">
          <Link
            href="/docs"
            aria-label="Orca ドキュメント（非公式日本語訳）"
            className="group flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <Image src="/docs/mark.svg" alt="" width={24} height={24} />
            <span className="font-sans text-sm font-semibold tracking-tight text-foreground">
              Orca ドキュメント
              <span className="ml-1.5 rounded border border-border px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                非公式日本語訳
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-5 sm:flex" aria-label="主なリンク">
            <Link
              href="/docs"
              className="rounded-md px-2 py-1 text-[13px] font-semibold text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              ドキュメント
            </Link>
            <Link href="/docs/changelog" className={linkClass}>
              更新履歴
            </Link>
            <a href="https://orca.dev/docs" className={linkClass}>
              原文（orca.dev）
            </a>
            <a href="https://orca.dev/download" className={linkClass}>
              ダウンロード
            </a>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <ThemeSwitch className="border-border bg-card" />
          <a
            href="https://github.com/stablyai/orca"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 ${linkClass}`}
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}
