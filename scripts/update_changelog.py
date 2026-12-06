#!/usr/bin/env python3
"""orca.dev/changelog の新しいリリースを検出し、日本語に要約・翻訳して
content/docs/changelog.mdx の先頭に追加する。GitHub Actions から実行する。

必要な環境変数: ANTHROPIC_API_KEY
任意: ANTHROPIC_MODEL (既定: claude-sonnet-5-5), MAX_NEW (既定: 10), DRY_RUN=1
"""
import html, json, os, pathlib, re, sys, urllib.request
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = ROOT / "content/docs/changelog.mdx"
GLOSSARY = ROOT / "GLOSSARY.md"
SRC = "https://orca.dev/changelog"
MODEL = os.environ.get("ANTHROPIC_MODEL", "claude-sonnet-5-5")
MAX_NEW = int(os.environ.get("MAX_NEW", "10"))
MONTHS = {m: i + 1 for i, m in enumerate(
    "January February March April May June July August September October November December".split())}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "orca-docs-jp-changelog-bot (+https://orca-docs-jp.dev)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8")


class Parser(HTMLParser):
    """section>h2(日付) 内の a[href=/changelog/x] タイトルと li 箇条書きを集める。"""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.items, self.date = [], None
        self._h2 = self._li = False
        self._title_href = None
        self._buf = ""
        self.cur = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "h2":
            self._h2, self._buf = True, ""
        elif tag == "a" and re.fullmatch(r"/changelog/[0-9-]+", a.get("href", "")):
            href = a["href"]
            if self.cur is None or self.cur["slug"] != href.rsplit("/", 1)[1]:
                self.cur = {"slug": href.rsplit("/", 1)[1], "date": self.date, "title": None, "bullets": []}
                self.items.append(self.cur)
                self._title_href, self._buf = href, ""
        elif tag == "li" and self.cur is not None:
            self._li, self._buf = True, ""

    def handle_data(self, d):
        if self._h2 or self._li or self._title_href:
            self._buf += d

    def handle_endtag(self, tag):
        if tag == "h2" and self._h2:
            self._h2 = False
            self.date = self._buf.strip()
        elif tag == "a" and self._title_href:
            if self.cur["title"] is None:
                self.cur["title"] = self._buf.strip()
            self._title_href = None
        elif tag == "section":
            self.cur = None  # フッターなど後続の li を拾わない
        elif tag == "li" and self._li:
            self._li = False
            self.cur["bullets"].append(self._buf.strip())


def ja_date(s):
    m = re.fullmatch(r"([A-Z][a-z]+) (\d{1,2}), (\d{4})", s or "")
    if not m or m.group(1) not in MONTHS:
        raise ValueError(f"unexpected date heading: {s!r}")
    return f"{m.group(3)}年{MONTHS[m.group(1)]}月{int(m.group(2))}日"


def translate(item):
    glossary = GLOSSARY.read_text() if GLOSSARY.exists() else ""
    prompt = f"""次の Orca の更新履歴の項目を日本語に翻訳してください。
規則: です・ます調。UI 文字列、コマンド、設定キー、製品名、ファイル名は英語のまま。説明の追加や省略はしない。箇条書きの数と順序を変えない。箇条書きの文末に句点「。」は付けない（原文にもない）。「Bot item」は「Bot 項目」、「worktree」は「ワークツリー」、「workspace」は「ワークスペース」と訳す。
用語集:
{glossary}

JSON だけを出力してください。形式: {{"title": "...", "bullets": ["...", ...]}}

入力:
{json.dumps({"title": item["title"], "bullets": item["bullets"]}, ensure_ascii=False)}"""
    body = json.dumps({"model": MODEL, "max_tokens": 4000,
                       "messages": [{"role": "user", "content": prompt}]}).encode()
    req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=body, headers={
        "x-api-key": os.environ["ANTHROPIC_API_KEY"], "anthropic-version": "2023-06-01",
        "content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        resp = json.load(r)
    # thinking ブロックなどが先頭に来ることがあるので、text ブロックだけを集める
    text = "".join(b.get("text", "") for b in resp.get("content", []) if b.get("type") == "text")
    if not text:
        raise ValueError(f"no text in API response (stop_reason={resp.get('stop_reason')})")
    out = json.loads(text[text.index("{"): text.rindex("}") + 1])
    validate(item, out)
    return out


def validate(item, out):
    if not isinstance(out.get("title"), str) or not out["title"].strip():
        raise ValueError("empty title")
    if len(out.get("bullets", [])) != len(item["bullets"]):
        raise ValueError("bullet count mismatch")
    for s in [out["title"], *out["bullets"]]:
        if not isinstance(s, str) or not s.strip():
            raise ValueError("empty text")
        if re.search(r"[<>{}\n]", s):  # MDX を壊す文字・改行
            raise ValueError(f"unsafe characters in: {s[:40]}")
        if not re.search(r"[぀-ヿ一-鿿]", s):
            raise ValueError(f"not Japanese: {s[:40]}")


def render(item, tr):
    s = item["slug"]; v = s.replace("-", ".")
    lines = [f"## {v} — {tr['title']} [#{s}]", "", ja_date(item["date"]), ""]
    lines += ["- " + b for b in tr["bullets"]]
    lines += ["", f"[日本語（機械翻訳）](https://orca-dev.translate.goog/changelog/{s}?_x_tr_sl=auto&_x_tr_tl=ja&_x_tr_hl=ja&_x_tr_pto=wapp) ・ [原文（英語）](https://orca.dev/changelog/{s})", ""]
    return "\n".join(lines) + "\n"


def main():
    p = Parser(); p.feed(fetch(SRC))
    items = [i for i in p.items if i["title"] and i["bullets"] and i["date"]]
    if len(items) < 10:  # ページ構造が変わった可能性
        sys.exit(f"parse error: only {len(items)} releases found (expected >= 10)")
    page = PAGE.read_text()
    known = set(re.findall(r"\[#(\d+-\d+-\d+)\]", page))
    new = [i for i in items if i["slug"] not in known]
    if not new:
        print("no new releases"); return
    if len(new) > MAX_NEW:
        sys.exit(f"too many new releases ({len(new)} > {MAX_NEW}); check manually")
    # 新しい順（ページ上の並び）を保つ
    blocks = [render(i, translate(i)) for i in new]
    if os.environ.get("DRY_RUN"):
        print("".join(blocks)); return
    pos = page.index("\n## ")  # 最初のリリース見出し
    PAGE.write_text(page[: pos + 1] + "".join(blocks) + page[pos + 1:])
    print("added:", ", ".join(i["slug"] for i in new))


if __name__ == "__main__":
    main()
