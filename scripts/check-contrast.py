"""Check the theme colors against the WCAG 2.2 AA contrast minimums.

Reads frontend/assets/css/theme.css, tests every text and background pairing
in both themes, and exits with a nonzero code if any pairing fails:
    python3 scripts/check-contrast.py
"""
import re
import sys
from pathlib import Path

THEME = (
    Path(__file__).resolve().parent.parent
    / "frontend" / "assets" / "css" / "theme.css"
)
TEXT_MINIMUM = 4.5
CONTROL_MINIMUM = 3.0

SURFACES = ["bg", "surface", "surface-alt"]
TINTS = [
    "accent-tint", "warn-tint", "danger-tint", "success-tint",
    "highlight-tint", "practice-bg", "hero-bg",
]
TONES = ["accent", "warn", "danger", "success"]


def list_pairs():
    """Return each (foreground, background, minimum) the site relies on."""
    pairs = [
        (text, background, TEXT_MINIMUM)
        for text in ["text", "text-muted", "primary"]
        for background in SURFACES + TINTS
    ]
    pairs += [
        (tone, surface, TEXT_MINIMUM)
        for tone in TONES for surface in SURFACES
    ]
    pairs += [(tone, f"{tone}-tint", TEXT_MINIMUM) for tone in TONES]
    pairs += [
        ("on-primary", "primary", TEXT_MINIMUM),
        ("on-primary", "primary-hover", TEXT_MINIMUM),
        ("button-edge", "surface", CONTROL_MINIMUM),
        ("button-edge", "surface-alt", CONTROL_MINIMUM),
        ("on-highlight", "highlight", TEXT_MINIMUM),
        ("highlight", "divider-bg", TEXT_MINIMUM),
        ("divider-text", "divider-bg", TEXT_MINIMUM),
        ("divider-accent", "divider-bg", TEXT_MINIMUM),
        ("divider-muted", "divider-bg", TEXT_MINIMUM),
        ("divider-focus", "divider-bg", CONTROL_MINIMUM),
        ("pop", "bg", CONTROL_MINIMUM),
    ]
    pairs += [
        ("focus", background, CONTROL_MINIMUM)
        for background in SURFACES + TINTS
    ]
    return pairs


def read_block(css, selector):
    """Return the custom properties declared after a selector."""
    block = re.search(re.escape(selector) + r" \{(.*?)\}", css, re.DOTALL)
    if block is None:
        raise ValueError(f"No block found for {selector} in {THEME.name}")
    return dict(re.findall(r"--([\w-]+):\s*([^;]+);", block[1]))


def parse_hex(value):
    """Return the red, green, and blue parts of a hex color."""
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", value):
        raise ValueError(f"Expected a six-digit hex color, found {value}")
    return [int(value[start:start + 2], 16) for start in (1, 3, 5)]


def resolve(name, tokens):
    """Return a token as RGB, mixing two colors where it is a tint."""
    value = tokens[name]
    mix = re.fullmatch(
        r"color-mix\(in srgb, var\(--([\w-]+)\) (\d+)%, var\(--([\w-]+)\)\)",
        value,
    )
    if mix is None:
        return parse_hex(value)
    share = int(mix[2]) / 100
    top, base = resolve(mix[1], tokens), resolve(mix[3], tokens)
    return [a * share + b * (1 - share) for a, b in zip(top, base)]


def find_luminance(rgb):
    """Return the WCAG relative luminance of a color."""
    parts = [part / 255 for part in rgb]
    linear = [
        part / 12.92 if part <= 0.04045 else ((part + 0.055) / 1.055) ** 2.4
        for part in parts
    ]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def find_contrast(first, second):
    """Return the contrast ratio between two colors."""
    light, dark = sorted(
        (find_luminance(first), find_luminance(second)), reverse=True
    )
    return (light + 0.05) / (dark + 0.05)


def check_theme(name, tokens):
    """Print each failure and a summary. Return the number of failures."""
    results = [
        (find_contrast(resolve(text, tokens), resolve(background, tokens)),
         text, background, minimum)
        for text, background, minimum in list_pairs()
    ]
    failures = [result for result in results if result[0] < result[3]]
    for ratio, text, background, minimum in failures:
        print(f"FAIL {name}: --{text} on --{background} is {ratio:.2f}:1, "
              f"needs {minimum}:1")
    ratio, text, background, _ = min(
        result for result in results if result[3] == TEXT_MINIMUM
    )
    print(f"{name}: {len(results) - len(failures)} of {len(results)} pairs "
          f"pass. Lowest text contrast is {ratio:.2f}:1, --{text} on "
          f"--{background}.")
    return len(failures)


def main():
    """Check both themes and return the total number of failures."""
    css = THEME.read_text(encoding="utf-8")
    light = read_block(css, '[data-theme="light"]')
    dark = light | read_block(css, '[data-theme="dark"]')
    return check_theme("Light", light) + check_theme("Dark", dark)


if __name__ == "__main__":
    sys.exit(1 if main() else 0)
