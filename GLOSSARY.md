# 用語集・翻訳方針

Orca ドキュメントを日本語に訳すときの表記ルールです。迷ったらここに追記して、全ページで揃えます。

## 方針

- 文体は「です・ます」調。直訳より、日本語として自然に読めることを優先する。
- **コード、コマンド、設定キー、ファイル名、URL、ショートカットキーは訳さない。** コードブロック内のコメントも原則そのまま。
- **Orca の画面（UI）は英語のままなので、ボタン名・メニュー名・設定名は原文どおり英語で書く。** 例：**Add Repo**、**Check for Updates**、Settings → General。必要なら初出で意味を補う。
- 見出しを訳すときは、**元の見出しのアンカー ID を必ず残す**（例：`## Linux [#linux]`、`## 概要 [#overview]`）。他ページからの `#anchor` リンクを壊さないため。原文の ID は `upstream/docs/` の同じ見出しから、小文字・ハイフン区切りで作られている。
- 内部リンク（`/docs/...`）のパスは変えない。原文と同じ URL 構造を保つ。
- 製品名・固有名詞（Orca、Claude Code、Codex、Cursor CLI、GitHub、Homebrew など）は訳さない。
- 原文にない説明は足さない。補足が必要なら訳注として明示する。

## 用語

| 英語 | 日本語 | 備考 |
| --- | --- | --- |
| worktree | ワークツリー | Git 公式の日本語表記に合わせる。コマンド名 `git worktree` はそのまま |
| agent | エージェント | |
| coding agent | コーディングエージェント | |
| repository / repo | リポジトリ | |
| base ref | ベース ref | 初出は「ベース ref（分岐元の参照）」と補う |
| branch | ブランチ | |
| commit / push | コミット / プッシュ | UI 上の語は英語のまま |
| diff | 差分 | 「差分表示」= diff view |
| hunk | ハンク | |
| pane / split | ペイン / 分割 | |
| tab | タブ | |
| terminal | ターミナル | |
| session | セッション | |
| hook | フック | |
| memory | メモリ | エージェントのメモリ（CLAUDE.md など） |
| hot-swap | ホットスワップ | |
| Design Mode | デザインモード | |
| Annotate AI Diff | AI の差分に注釈を付ける | 機能名として扱うときは原文名も併記 |
| self-hosted | セルフホスト | |
| RC (release candidate) | RC（リリース候補版） | |
| stable | 安定版（stable） | チャンネル名は stable のまま併記 |
| landing screen | 最初の画面 | |
| fan out | 並列に振り分ける | |
| subscription | サブスクリプション | |
| credentials | 認証情報 | |
| headless | ヘッドレス | |
| notarized | 公証済み（notarized） | macOS |
