#!/usr/bin/env python3
"""Build one venture page: markdown in, a styled HTML page out.

    python3 build.py <page.md> --title "Title" --meta "line under the title" [--flows page-flows.js]

Writes <page>.html beside <page.md> and prints its path. Each "##" section becomes a card.
Tables scroll inside their card. The canvases in README.md beside this file draw as grids.
--flows names the page's drawings file: each drawing is <div id="flow-..." class="flow"></div>
in the markdown, and the file renders it with kit.js. Start one from example-flows.js.
Links to other .md pages are pointed at their .html.

Needs Python 3 and pandoc. The page loads Tailwind, React Flow and KaTeX from public servers.
"""
from __future__ import annotations

import argparse
import datetime
import html
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PANDOC_TIMEOUT_S = 120

KATEX = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist"
MATH_HEAD = f'<link rel="stylesheet" href="{KATEX}/katex.min.css">\n'
MATH_TAIL = (
    f'<script defer src="{KATEX}/katex.min.js"></script>\n'
    "<script>window.addEventListener('DOMContentLoaded', function () {\n"
    "  document.querySelectorAll('span.math').forEach(function (el) {\n"
    "    katex.render(el.textContent, el, {displayMode: el.classList.contains('display'), throwOnError: false});\n"
    "  });\n"
    "});</script>\n"
)

FLOW_HEAD = """<link rel="stylesheet" href="https://unpkg.com/reactflow@11.11.4/dist/style.css">
<style>
  .flow { margin: 12px 0 8px; }
  .flow-legend { display: flex; flex-wrap: wrap; gap: 14px; margin: 0 0 10px; font-size: 12px; color: #334155; }
  .flow-chip { display: inline-flex; align-items: center; gap: 6px; }
  .flow-chip i { width: 14px; height: 14px; border-radius: 3px; border-width: 1.5px; display: inline-block; }
</style>
"""
FLOW_LIBS = (
    '<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>\n'
    '<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>\n'
    '<script src="https://unpkg.com/reactflow@11.11.4/dist/umd/index.js"></script>\n'
)

SHELL = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<script src="https://cdn.tailwindcss.com"></script>
<style type="text/tailwindcss">
  @layer utilities {{ .tabular {{ font-variant-numeric: tabular-nums; }} }}
  @layer components {{
    .card  {{ @apply bg-white rounded-xl border border-slate-200 p-5 mb-6; }}
    .h2    {{ @apply text-lg font-semibold text-slate-900 mb-2; }}
    .h3    {{ @apply text-base font-semibold text-slate-800 mt-5 mb-1; }}
    .th    {{ @apply text-left font-semibold text-slate-600 text-xs uppercase tracking-wide
                    border-b border-slate-300 py-2 px-2; }}
    .td    {{ @apply border-b border-slate-100 py-1.5 px-2 align-top; }}
    .prose-body ul {{ @apply list-disc pl-6 mb-3 space-y-1; }}
    .prose-body ol {{ @apply list-decimal pl-6 mb-3 space-y-1; }}
    .prose-body code {{ @apply bg-slate-100 rounded px-1 text-xs; overflow-wrap: anywhere; }}
    .prose-body pre {{ @apply bg-slate-900 text-slate-100 rounded-lg p-4 text-xs overflow-x-auto mb-3; }}
    .prose-body pre code {{ @apply bg-transparent p-0; }}
    .prose-body p {{ @apply mb-3 leading-relaxed; }}
    .prose-body a {{ @apply text-blue-700 underline; }}
  }}
</style>
<style>
  .report-shell {{ max-width: 1280px; }}
  .report-shell.report-shell--wide {{ max-width: 1500px; }}
</style>
</head>
<body class="bg-gray-50 text-gray-900 font-sans text-sm">
<div class="report-shell mx-auto p-4 md:p-8">
  <div class="bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-xl p-6 mb-6">
    <h1 class="text-2xl font-semibold">{title}</h1>
    <p class="mt-1 text-slate-300 text-sm">{meta}</p>
  </div>
{body}
  <div class="text-xs text-gray-500 mt-10 mb-4 text-center">Generated {generated}</div>
</div>
<script>
  (function () {{
    function fitTables() {{
      var shell = document.querySelector('.report-shell');
      if (!shell) return;
      shell.classList.remove('report-shell--wide');
      var tables = shell.querySelectorAll('table');
      for (var i = 0; i < tables.length; i++) {{
        if (tables[i].scrollWidth > tables[i].parentElement.clientWidth + 1) {{
          shell.classList.add('report-shell--wide');
          return;
        }}
      }}
    }}
    window.addEventListener('load', function () {{ fitTables(); setTimeout(fitTables, 250); }});
    window.addEventListener('resize', fitTables);
  }})();
</script>
</body>
</html>
"""


class BuildError(Exception):
    """A page could not be built. The message says why, for the person running it."""


def to_html(markdown: str) -> str:
    """Converts markdown to an HTML fragment with pandoc."""
    if shutil.which("pandoc") is None:
        raise BuildError("pandoc is not installed. On a Mac: brew install pandoc. Elsewhere: https://pandoc.org/installing.html")
    try:
        done = subprocess.run(
            ["pandoc", "-f", "markdown", "-t", "html5", "--wrap=none", "--katex"],
            input=markdown, capture_output=True, text=True, encoding="utf-8", timeout=PANDOC_TIMEOUT_S,
        )
    except subprocess.TimeoutExpired as e:
        raise BuildError(f"pandoc took longer than {PANDOC_TIMEOUT_S} s") from e
    if done.returncode != 0:
        raise BuildError(f"pandoc failed: {done.stderr.strip()}")
    return done.stdout


def decorate(frag: str) -> str:
    """Gives tables, cells and subheadings the page's classes."""
    frag = re.sub(r"<table(?:\s[^>]*)?>", '<div class="overflow-x-auto"><table class="w-full text-sm mb-3">', frag)
    frag = frag.replace("</table>", "</table></div>")
    frag = re.sub(r"<th(?![a-z])([^>]*)>", r'<th class="th"\1>', frag)
    frag = re.sub(r"<td(?![a-z])([^>]*)>", r'<td class="td"\1>', frag)
    return re.sub(r"<h3([^>]*)>", r'<h3 class="h3"\1>', frag)


def cards(frag: str) -> str:
    """Splits the fragment at each <h2> and wraps every section in a card."""
    out = []
    for part in re.split(r"(?=<h2[ >])", frag):
        if part.strip():
            part = re.sub(r"<h2([^>]*)>", r'<h2 class="h2"\1>', part, count=1)
            out.append(f'<div class="card prose-body">\n{part}\n</div>')
    return "\n".join(out)


def md_links_to_html(page: str) -> str:
    """Points each relative link to a .md page at the .html built beside it."""
    return re.sub(r'href="(?!https?:)([^"#]+)\.md(#[^"]*)?"', lambda m: f'href="{m.group(1)}.html{m.group(2) or ""}"', page)


def add_head_and_tail(page: str, head: str, tail: str) -> str:
    """Inserts head before </head> and tail before </body>."""
    return page.replace("</head>", head + "</head>", 1).replace("</body>", tail + "</body>", 1)


def build(src: Path, title: str, meta: str, flows: Path | None, today: datetime.date) -> Path:
    """Builds <src>.html beside src and returns its path."""
    body_md = src.read_text(encoding="utf-8")
    h1 = re.search(r"^# (.+)$", body_md, re.MULTILINE)
    if h1:
        body_md = body_md.replace(h1.group(0), "", 1)
    frag = to_html(body_md)
    page = SHELL.format(
        title=html.escape(title or (h1.group(1) if h1 else src.stem)), meta=html.escape(meta),
        body=cards(decorate(frag)), generated=today.isoformat(),
    )
    page = add_head_and_tail(page, f"<style>\n{(HERE / 'style.css').read_text(encoding='utf-8')}\n</style>\n", "")
    if 'class="math' in frag:
        page = add_head_and_tail(page, MATH_HEAD, MATH_TAIL)
    if flows is not None:
        scripts = f"<script>\n{(HERE / 'kit.js').read_text(encoding='utf-8')}\n</script>\n<script>\n{flows.read_text(encoding='utf-8')}\n</script>\n"
        page = add_head_and_tail(page, FLOW_HEAD, FLOW_LIBS + scripts)
    out = src.with_suffix(".html")
    out.write_text(md_links_to_html(page), encoding="utf-8")
    return out.resolve()


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("src", type=Path)
    ap.add_argument("--title", default="")
    ap.add_argument("--meta", default="")
    ap.add_argument("--flows", type=Path)
    a = ap.parse_args(argv)
    try:
        print(build(a.src, a.title, a.meta, a.flows, datetime.date.today()))
    except (BuildError, OSError) as e:
        print(f"build.py: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
