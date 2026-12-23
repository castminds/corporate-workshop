# Design

To see the whole system in both themes, open `frontend/design-system.html`.

## Intent

The design is bright and direct, and still suits a corporate room. Black text on white keeps every slide easy to read. Yellow and green add energy, and each one appears only where it has a job. One sans-serif font keeps the pages plain and modern.

## What each color does

| Token | Job |
| --- | --- |
| `--bg`, `--surface`, `--surface-alt` | Page, cards, and prompt blocks |
| `--text`, `--text-muted` | Main and secondary text |
| `--primary` | Headings, links, and buttons |
| `--highlight` | Yellow fills for exercises, step numbers, and practice time |
| `--practice-bg`, `--hero-bg` | Exercise slides and the top of the home page. Yellow in the light theme, black in the dark theme |
| `--pop` | Bright green fills for charts, strong examples, and progress |
| `--gold` | The bar on caution callouts |
| `--accent` | Green text for examples |
| `--warn` | Text for things to be careful with |
| `--danger` | Information that must never be entered |
| `--success` | Strong prompts and tips |
| `--border`, `--focus` | Edges, and the ring around the selected control |
| `--on-primary` | Text on buttons |
| `--divider-*` | The cover, module openers, and appendix divider, in black with yellow |

`--highlight`, `--pop`, and `--gold` are fills only. They are too bright to read as text on white.

Color never carries meaning alone. Every callout also has a label and its own icon shape.

## Shape and layout

- Buttons have softly rounded corners, set by `--button-radius`. Cards, diagrams, and images are square.
- The dark theme uses only black and charcoal surfaces. Yellow marks buttons, links, and exercises, so panels are never tinted.
- The menu stays in view and underlines the current section.
- A module row or handout card is one large link, so it is easy to select.
- Every target is at least 24px high.

## Links and buttons

| Element | At rest | On hover |
| --- | --- | --- |
| Main button | Solid fill | Shifts one shade, lighter in both themes |
| Secondary button | Outline | Gains a light wash |
| Text link | Thin underline | Yellow highlight, or black on a yellow slide |
| Menu link | Gray | A line draws in from the left |
| Row or card | An arrow on the right | A light tint, and the arrow moves 4px |

Use one main button per group. Put any other action beside it as a secondary button.

## Type

| Use | Font |
| --- | --- |
| Headings | Inter, semibold |
| Body, controls, and prompts | Inter |

Slide titles are at least 44px, body text at least 24px, and captions at least 18px. Prompts and tool sidebars are at least 20px.

## Re-skin it for a client

1. Open `frontend/assets/css/theme.css`.
2. Change the colors under **Light theme** and **Dark theme**. Use six-digit hex values. In the light theme, the tinted backgrounds update on their own.
3. To change a font, add its WOFF2 files and license to `frontend/assets/fonts/`. Then edit the `@font-face` rules and the `--font-` values. If you rename a preloaded font file, update the `preload` links in the HTML pages.
4. Run `python3 scripts/check-contrast.py`. If a pairing fails, darken the color in the light theme or lighten it in the dark theme.
5. Review `design-system.html`, then make a new PDF of the slides.

The logos, favicon, and link preview image are separate files, so replace them by hand.

## Motion

Slides fade in 200 milliseconds. Steps fade in and move up 8 pixels. Motion is used only to show order: the delegation pattern, the strong prompts, and the verification checks.

## Do not add

- Parallax, particles, or animated gradients
- 3D, cube, or zoom transitions
- Video or audio that plays by itself
- Confetti, cursor effects, or anything that loops
- Neon colors, glowing shapes, or circuit-board backgrounds
- Robots, brains, or stock or generated photos of people
- Company logos or product screenshots
- Emojis or em dashes
