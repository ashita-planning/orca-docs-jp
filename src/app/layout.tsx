import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
import { RootProvider } from 'fumadocs-ui/provider/next'
import './globals.css'

const siteUrl = 'https://orca-docs-jp.dev'
// Google タグマネージャーのコンテナ ID
const gtmId = 'GTM-NDK56N5D'

export const metadata: Metadata = {
  title: 'Orca ドキュメント（非公式日本語訳）',
  description: 'Orca（AIコーディングエージェント向けの worktree IDE）のドキュメントの非公式な日本語訳です。',
  metadataBase: new URL(siteUrl),
  applicationName: 'Orca ドキュメント（非公式日本語訳）',
  icons: {
    icon: '/docs/favicon.svg'
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: `${siteUrl}/docs`,
    siteName: 'Orca ドキュメント（非公式日本語訳）',
    title: 'Orca ドキュメント（非公式日本語訳）',
    description: 'Orca のドキュメントの非公式な日本語訳です。'
  },
  twitter: {
    card: 'summary',
    title: 'Orca ドキュメント（非公式日本語訳）',
    description: 'Orca のドキュメントの非公式な日本語訳です。'
  },
  // 翻訳が主要ページに行き渡るまでは検索エンジンに載せない。公開準備ができたら index: true に戻す
  robots: {
    index: false,
    follow: false
  },
  alternates: {
    canonical: `${siteUrl}/docs`
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="ja" className="bg-background text-foreground" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="gtm-loader"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
          strategy="afterInteractive"
        />
        <RootProvider search={{ enabled: false }} theme={{ defaultTheme: 'dark' }}>
          {children}
        </RootProvider>
      </body>
    </html>
  )
}
