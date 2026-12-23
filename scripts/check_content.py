"""Check the repository for content that should not be published.

Looks for em dashes, emojis, tracking links, contact details, access keys,
and broken local links. Run from the repository root:
    python3 scripts/check_content.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEXT_TYPES = {".css", ".html", ".js", ".md", ".mjs", ".py", ".svg", ".toml"}
SKIPPED_FOLDERS = {".git", "vendor"}

PATTERNS = {
    "em dash": r"\u2014|&mdash;|&#8212;",
    "emoji": r"[\u2600-\u27bf\U0001f000-\U0001faff]",
    "tracking link": r"utm_[a-z]+=",
    # Only domains reserved for examples are allowed.
    "email address": (
        r"[\w.+-]+@(?!(?:[\w-]+\.)?example(?:\.com)?\b)[\w-]+\.\w+"
    ),
    "phone number": r"\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b",
    "access key": r"\b(?:sk-|ghp_|github_pat_|AKIA|AIza|xox[bp]-)\w{8,}",
}
# Drawing coordinates in an SVG can look like phone numbers.
COORDINATES = re.compile(r'\b(?:d|viewBox)="[MmLlHhVvCcSsQqTtAaZz\d\s.,-]*"')
LINK = re.compile(r'(?:href|src)="([^"$]+)"|\]\(([^)]+)\)')


def list_text_files():
    """Return every text file written for this project."""
    return [
        path for path in sorted(ROOT.rglob("*"))
        if path.suffix in TEXT_TYPES
        and not SKIPPED_FOLDERS & set(path.relative_to(ROOT).parts)
        # This file contains the patterns themselves.
        and path != Path(__file__).resolve()
    ]


def find_patterns(path, text):
    """Return a message for each unwanted pattern in a file."""
    return [
        f"{path.relative_to(ROOT)}:{number}: {name}"
        for number, line in enumerate(text.splitlines(), start=1)
        for name, pattern in PATTERNS.items()
        if re.search(pattern, COORDINATES.sub("", line))
    ]


def find_broken_links(path, text):
    """Return a message for each local link with no matching file."""
    messages = []
    for match in LINK.finditer(text):
        target = (match[1] or match[2]).split("#")[0].split("?")[0]
        is_local = target and not re.match(r"[a-z]+:|\{", target)
        if is_local and not (path.parent / target).exists():
            messages.append(f"{path.relative_to(ROOT)}: missing {target}")
    return messages


def main():
    """Report every problem and return the number found."""
    problems = []
    for path in list_text_files():
        text = path.read_text(encoding="utf-8")
        problems += find_patterns(path, text)
        if path.suffix in {".html", ".md"}:
            problems += find_broken_links(path, text)
    print("\n".join(problems) or "No problems found.")
    return len(problems)


if __name__ == "__main__":
    sys.exit(1 if main() else 0)
