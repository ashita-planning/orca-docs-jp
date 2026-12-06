import { createFromSource } from 'fumadocs-core/search/server'
import { source } from '@/lib/source'

export const dynamic = 'force-static'

// 静的書き出し用: 検索インデックスをビルド時に1ファイルへ出力する
export const { staticGET: GET } = createFromSource(source)
