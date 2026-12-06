import Link from 'next/link'

const linkClass =
  'rounded-md px-1 py-0.5 transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50'

export function DocsFooter() {
  return (
    <footer className="border-t border-border bg-background pb-8 pt-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            <p className="mb-2 font-semibold text-foreground">
              Orca ドキュメント（非公式日本語訳）
            </p>
            <p>
              このサイトは、Lovecast Inc. が公開している Orca のドキュメントを、有志が日本語に訳した
              非公式のものです。Lovecast Inc. および Orca 開発元とは関係がなく、公式の見解ではありません。
              内容に食い違いがある場合は、原文（英語）が正です。
            </p>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-foreground">
              リンク
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/docs" className={linkClass}>
                  ドキュメント（日本語）
                </Link>
              </li>
              <li>
                <a href="https://orca.dev/docs" className={linkClass}>
                  原文のドキュメント（orca.dev）
                </a>
              </li>
              <li>
                <a href="https://github.com/stablyai/orca" className={linkClass}>
                  GitHub（stablyai/orca）
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted-foreground md:flex-row md:items-center">
          <p>
            原文 © 2026 Lovecast Inc. ·{' '}
            <a
              href="https://github.com/stablyai/orca/blob/main/LICENSE"
              className="rounded-sm underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              MIT License
            </a>
            {' '}のもとで翻訳・公開しています。
          </p>
          <a
            href="https://github.com/stablyai/orca/tree/main/docs/site"
            className="rounded-sm underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            原文のソース: stablyai/orca の docs/site
          </a>
        </div>
      </div>
    </footer>
  )
}
