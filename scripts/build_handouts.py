"""Convert the Markdown handouts into printable HTML pages.

Run from the repository root after editing a handout:
    pip install markdown
    python3 scripts/build_handouts.py
"""
import re
from pathlib import Path

import markdown

HANDOUTS = Path(__file__).parent.parent / "frontend" / "handouts"

PAGE = """<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} | AI Assistants at Work</title>
    <link
      rel="icon" href="../assets/images/favicon.svg" type="image/svg+xml"
    />
    <link rel="stylesheet" href="../assets/css/theme.css" />
    <link rel="stylesheet" href="../assets/css/handout.css" />
    <script type="module" src="../src/pages/handout.js"></script>
  </head>
  <body>
    <nav aria-label="Handout">
      <a class="brand" href="../index.html">
        <img
          src="../assets/images/logo-black.svg"
          alt="CAST Minds"
          width="155"
          height="28"
        />
      </a>
      <a href="../index.html#handouts">All handouts</a>
      <a href="{name}.md">Markdown version</a>
      <button class="button print-button" type="button">Print</button>
    </nav>
    <main>
{body}
    </main>
  </body>
</html>
"""

PROMPT = """<div class="prompt-block">
<div class="prompt-head">
<h3>{label}</h3>
<button class="copy-button" type="button">Copy prompt</button>
</div>
<div class="prompt-text">
{text}
</div>
</div>"""

MESSAGE = """<div class="mock">
<p class="mock-label">Synthetic example</p>
{text}
</div>"""

# Quoted text is an invented message in this handout, and a prompt elsewhere.
MESSAGE_HANDOUTS = {"practice-materials"}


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


def add_blocks(html, name):
    """Turn quoted text into prompt blocks or labeled example messages."""
    if name in MESSAGE_HANDOUTS:
        # A message keeps its sender, date, and subject in the same box.
        return re.sub(
            r"(<p><strong>Message (?:(?!</p>).)*</p>\n)?"
            r"<blockquote>\n(.*?)\n</blockquote>",
            lambda quote: MESSAGE.format(text=(quote[1] or "") + quote[2]),
            html,
            flags=re.DOTALL,
        )
    html = re.sub(
        r"<blockquote>\n(.*?)\n</blockquote>",
        lambda quote: PROMPT.format(label="Prompt", text=quote[1]),
        html,
        flags=re.DOTALL,
    )
    # The prompt library lists each prompt as a numbered paragraph.
    return re.sub(
        r"<p><strong>(\d+\. .*?)\.</strong> (.*?)</p>",
        lambda prompt: PROMPT.format(
            label=prompt[1], text=f"<p>{prompt[2]}</p>"
        ),
        html,
    )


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
    body = add_blocks(body, source.stem)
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
