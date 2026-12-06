import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { findNeighbour } from 'fumadocs-core/page-tree'
import { Prose } from '@/components/docs/prose'
import { source } from '@/lib/source'

const siteUrl = 'https://orca-docs-jp.dev'
const upstreamUrl = 'https://orca.dev'

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug?: string[] }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = source.getPage(slug)
  if (!page) {
    return {}
  }
  const { title, description, keywords } = page.data
  return {
    title: `${title} — Orca ドキュメント（非公式日本語訳）`,
    description: description ?? `${title} — Orca ドキュメントの非公式日本語訳。`,
    keywords,
    alternates: { canonical: `${siteUrl}${page.url}` },
    openGraph: {
      type: 'article',
      title: `${title} — Orca ドキュメント（非公式日本語訳）`,
      description: description ?? `${title} — Orca ドキュメントの非公式日本語訳。`,
      url: `${siteUrl}${page.url}`,
      siteName: 'Orca ドキュメント（非公式日本語訳）'
    },
    twitter: {
      card: 'summary',
      title: `${title} — Orca ドキュメント（非公式日本語訳）`,
      description: description ?? `${title} — Orca ドキュメントの非公式日本語訳。`
    }
  }
}

export default async function DocsPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params
  const page = source.getPage(slug)
  if (!page) {
    notFound()
  }

  const MdxBody = page.data.body
  const { previous, next } = findNeighbour(source.pageTree, page.url)

  return (
    <article>
      <div
        role="note"
        className="mb-6 rounded-lg border border-border bg-card px-4 py-3 text-xs leading-relaxed text-muted-foreground"
      >
        これは Orca 公式ドキュメントの<strong className="text-foreground">非公式な日本語訳</strong>
        です。内容に食い違いがある場合は原文（英語）が正です。
      </div>
      <header className="mb-8">
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {page.data.title}
        </h1>
        {page.data.description && (
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {page.data.description}
          </p>
        )}
        <p className="mt-4 text-sm text-muted-foreground">
          <a
            href={`${upstreamUrl}${page.url}`}
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
          >
            原文（英語）を見る
          </a>
        </p>
      </header>

      <Prose>
        <MdxBody />
      </Prose>

      <nav
        className="mt-16 flex flex-col items-stretch justify-between gap-3 border-t border-border pt-8 text-sm sm:flex-row sm:items-center sm:gap-4"
        aria-label="ページ移動"
      >
        {previous ? (
          <Link
            href={previous.url}
            className="group flex-1 rounded-xl border border-border bg-card p-4 transition-colors hover:border-ring/60 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              前のページ
            </div>
            <div className="text-foreground">{previous.name}</div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
        {next ? (
          <Link
            href={next.url}
            className="group flex-1 rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-ring/60 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <div className="mb-1 flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              次のページ
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </div>
            <div className="text-foreground">{next.name}</div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </nav>
    </article>
  )
}
