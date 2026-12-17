"""Make a safe copy of a partner's documents, and check that no real name is left.

The lead keeps the raw documents in secure/ and the key OUTSIDE the venture's repo.
Agents work only on the safe copy.

    python3 -I safe_copy.py apply SRC... --out DIR --key KEY.json [--scale]
    python3 -I safe_copy.py check PATH... --key KEY.json

apply  writes a safe copy of each text file (txt, md, csv, json, html, js, py) into DIR,
       with every real name in the key replaced by its steady placeholder.
       --scale multiplies each amount by the key's hidden factor, so sums still work,
       and keeps the thresholds the key lists as written.
check  walks each path and reports every line that still holds a name in the key,
       by entry number and kind only, so the report itself holds no real name.
       Exit 1 if any is found. Short forms marked "grep": false, which also occur as
       ordinary words, are listed apart for a person to review. Files it cannot read
       as text (xlsx, docx, pdf) are counted, not checked: export them to CSV or text
       first. It never enters a folder called secure.

The key, a JSON file:

    {
      "entries": [
        {"real": "Jane Smith", "placeholder": "Person A", "kind": "person"},
        {"real": "Smith", "placeholder": "A", "kind": "person", "whole_word": true, "grep": false}
      ],
      "amount_factor": 1.37,
      "keep_amounts": ["R1 000 000"],
      "currency": ["R", "ZAR"]
    }

"currency" lists the prefixes an amount is written with. It defaults to R, ZAR, $, USD,
EUR, GBP, the euro sign and the pound sign.
"""

import argparse
import json
import os
import re
import sys
from pathlib import Path

TEXT_SUFFIXES = {".txt", ".md", ".csv", ".json", ".html", ".js", ".py"}
SKIP_DIRS = {".git", "node_modules", "secure", "__pycache__"}
OTHER_SUFFIXES = {".xlsx", ".xls", ".docx", ".doc", ".pdf"}
DEFAULT_CURRENCY = ["ZAR", "USD", "EUR", "GBP", "R", "$", "\u20ac", "\u00a3"]


def amount_pattern(prefixes):
    """One pattern for an amount written after any of the prefixes, longest prefix first."""
    alternatives = "|".join(re.escape(p) for p in sorted(prefixes, key=len, reverse=True))
    return re.compile(r"(?<![\w])(" + alternatives + r") ?(\d{1,3}(?:[ ,\u00a0]\d{3})+|\d+)([.,]\d{2})?(?![\d])")


def load_key(path):
    with open(path, encoding="utf-8") as handle:
        return json.load(handle)


def rule_for(entry):
    """One compiled pattern for one key entry. Short forms match whole words, case kept."""
    body = re.escape(entry["real"])
    if entry.get("whole_word"):
        return re.compile(r"(?<![\w])" + body + r"(?![\w])")
    return re.compile(body, re.IGNORECASE)


def build_rules(key):
    """Longest real name first, so a full name is replaced before its short form."""
    entries = sorted(enumerate(key["entries"]), key=lambda pair: -len(pair[1]["real"]))
    return [(number, entry, rule_for(entry)) for number, entry in entries]


def replace_names(text, rules):
    for _, entry, pattern in rules:
        text = pattern.sub(entry["placeholder"], text)
    return text


def digits(text):
    return re.sub(r"\D", "", text)


def scale_amounts(text, factor, keep, prefixes):
    """Multiply each amount by the factor. Thresholds in keep stay as written."""
    kept = {digits(amount) for amount in keep}

    def scaled(match):
        prefix, whole, cents = match.group(1), match.group(2), match.group(3) or ""
        if digits(whole) in kept and not cents:
            return match.group(0)
        value = float(digits(whole) + "." + (digits(cents) or "0")) * factor
        return "{}{:,.2f}".format(prefix, value)
    return amount_pattern(prefixes).sub(scaled, text)


def text_files(paths):
    for root in paths:
        root = Path(root)
        if root.is_file():
            yield root
            continue
        for folder, dirs, files in os.walk(root):
            dirs[:] = [name for name in dirs if name not in SKIP_DIRS]
            for name in files:
                if Path(name).suffix.lower() in TEXT_SUFFIXES:
                    yield Path(folder) / name


def apply(sources, out, key, scale):
    rules = build_rules(key)
    out.mkdir(parents=True, exist_ok=True)
    for source in text_files(sources):
        text = replace_names(source.read_text(encoding="utf-8"), rules)
        if scale:
            text = scale_amounts(text, key["amount_factor"], set(key.get("keep_amounts", [])),
                                 key.get("currency", DEFAULT_CURRENCY))
        target = out / replace_names(source.name, rules)
        target.write_text(text, encoding="utf-8")
        print("wrote", target)


def find_hits(paths, key, checked):
    rules = [(n, e, p) for n, e, p in build_rules(key) if e.get("grep", True) is checked]
    hits = []
    for path in text_files(paths):
        try:
            lines = path.read_text(encoding="utf-8").splitlines()
        except UnicodeDecodeError:
            continue
        for line_no, line in enumerate(lines, 1):
            hits += [(path, line_no, n, e["kind"]) for n, e, p in rules if p.search(line)]
    return hits


def unread_files(paths):
    count = 0
    for root in paths:
        for folder, dirs, files in os.walk(root):
            dirs[:] = [name for name in dirs if name not in SKIP_DIRS]
            count += sum(Path(name).suffix.lower() in OTHER_SUFFIXES for name in files)
    return count


def check(paths, key):
    hits = find_hits(paths, key, checked=True)
    for path, line_no, number, kind in hits:
        print("{}:{}: key entry {} ({})".format(path, line_no, number, kind))
    review = find_hits(paths, key, checked=False)
    for path, line_no, number, kind in review:
        print("{}:{}: review by hand, short form {} ({})".format(path, line_no, number, kind))
    print("{} hit(s) for {} names in the key".format(len(hits), len(key["entries"])))
    print("{} short-form match(es) to review; {} xlsx, docx or pdf file(s) not checked".format(
        len(review), unread_files(paths)))
    return 1 if hits else 0


def main(argv):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("mode", choices=["apply", "check"])
    parser.add_argument("paths", nargs="+")
    parser.add_argument("--out", type=Path)
    parser.add_argument("--scale", action="store_true")
    parser.add_argument("--key", type=Path, required=True, help="the key file, kept outside the repo")
    args = parser.parse_args(argv)
    key = load_key(args.key)
    if args.mode == "check":
        return check(args.paths, key)
    if args.out is None:
        parser.error("apply needs --out")
    apply(args.paths, args.out, key, args.scale)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
