# Orca ドキュメント（非公式日本語訳）

[Orca](https://orca.dev) のドキュメント（<https://orca.dev/docs>）を日本語に訳した、非公式のサイトです。公開先: <https://orca-docs-jp.dev>

- 原文: [stablyai/orca](https://github.com/stablyai/orca) の `docs/site`（MIT License, © 2026 Lovecast Inc.）
- Lovecast Inc. および Orca の開発元とは関係のない、個人による非公式の翻訳です。内容に食い違いがある場合は原文が正です。
- 本リポジトリも原文と同じ MIT License です（`LICENSE`）。

## 構成

| パス | 内容 |
| --- | --- |
| `content/docs/` | 日本語版の本文（MDX）。未翻訳のページは英語のまま入っています |
| `upstream/docs/` | 翻訳の基準にしている原文のスナップショット |
| `upstream/UPSTREAM_COMMIT` | 上のスナップショットの stablyai/orca のコミット |
| `GLOSSARY.md` | 用語集と翻訳方針（**翻訳前に必ず読む**） |
| `TRANSLATION_STATUS.md` | ページごとの翻訳状況 |

サイトは本家と同じ Next.js + Fumadocs 製で、`output: 'export'` による静的書き出しです（検索はビルド時に生成した索引をブラウザで引きます）。

## 開発

```
pnpm install
pnpm dev      # http://localhost:3004
pnpm build    # out/ に静的ファイルを書き出す
```

## 公開（Cloudflare Pages）

- Build command: `pnpm build`
- Build output directory: `out`
- Node.js: 22 以上

## 翻訳のルール（要点）

- 本文は `content/docs/` の MDX を直接訳す。コード・コマンド・URL は訳さない。
- 見出しを訳すときは、原文のアンカー ID を `## 見出し [#original-id]` の形で残す。
- 内部リンクのパスは変えない。
- 画面（UI）の表示は英語のままなので、ボタン名・メニュー名は英語で書く。

## 原文の更新への追従

1. stablyai/orca の最新を取得し、`docs/site/content/docs` を `upstream/docs` と比較する。
2. 差分のあったページだけを再翻訳し、`upstream/` を更新して `UPSTREAM_COMMIT` を書き換える。
