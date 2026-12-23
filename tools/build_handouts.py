"""Convert the Markdown handouts into printable HTML pages.

Run from the repository root after editing a handout:
    pip install markdown
    python3 tools/build_handouts.py
"""
import re
from pathlib import Path

import markdown

HANDOUTS = Path(__file__).parent.parent / "frontend" / "handouts"

PAGE = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} | AI Assistants at Work</title>
    <link rel="icon" href="../src/assets/icon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="../src/assets/styles/handout.css" />
  </head>
  <body>
    <nav aria-label="Handout">
      <a href="../index.html#handouts">All handouts</a>
      <a href="{name}.md">Markdown version</a>
    </nav>
    <main>
{body}
    </main>
  </body>
</html>
"""


def add_checkboxes(html):
    """Replace Markdown task markers with an empty box to tick by hand."""
    return html.replace("<li>[ ] ", '<li class="check">')


def label_table_cells(html):
    """Mark the header cells so screen readers can announce them."""
    html = html.replace("<th>", '<th scope="col">')
    html = re.sub(
        r'(<th scope="col")(>(?:My request|Your answer)<)',
        r'\1 class="answer-column"\2',
        html,
    )
    return re.sub(
        r"<tr>\n<td><strong>(.*?)</strong>(.*?)</td>",
        r'<tr>\n<th scope="row">\1\2</th>',
        html,
    )


def keep_message_lines(text):
    """Keep the From, Received, and Subject lines on separate lines."""
    return re.sub(r"^((?:\*\*Message|From:|Received:).*)$", r"\1  ", text,
                  flags=re.MULTILINE)


def build_page(source):
    """Return the HTML page for one Markdown handout."""
    text = source.read_text(encoding="utf-8")
    title = text.splitlines()[0].removeprefix("# ")
    body = markdown.markdown(
        keep_message_lines(text),
        extensions=["tables", "smarty", "sane_lists"],
        extension_configs={"smarty": {"smart_dashes": False}},
    )
    body = label_table_cells(add_checkboxes(body))
    return PAGE.format(title=title, name=source.stem, body=body)


def main():
    """Build every handout."""
    for source in sorted(HANDOUTS.glob("*.md")):
        source.with_suffix(".html").write_text(
            build_page(source), encoding="utf-8"
        )
        print(f"Built {source.stem}.html")


if __name__ == "__main__":
    main()
