import pathlib,re
root=pathlib.Path(__file__).resolve().parent.parent
rows=[]
for f in sorted((root/'content/docs').rglob('*.mdx')):
    rel=f.relative_to(root/'content/docs')
    if not (root/'upstream/docs'/rel).exists(): continue
    done=f.read_text()!=(root/'upstream/docs'/rel).read_text()
    rows.append((str(rel.with_suffix('')),'翻訳済み' if done else '未翻訳'))
out='# 翻訳状況\n\n原文の基準コミット: `upstream/UPSTREAM_COMMIT` を参照。\n\n| ページ | 状況 |\n| --- | --- |\n'+''.join(f'| `{a}` | {b} |\n' for a,b in rows)
(root/'TRANSLATION_STATUS.md').write_text(out)
print(sum(b=='翻訳済み' for _,b in rows),'/',len(rows))
