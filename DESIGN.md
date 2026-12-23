# Design

To see the whole system in both themes, open `frontend/design-system.html`.

## Intent

The audience may be anxious about AI, so the design is calm and familiar. It looks more like a well-made book than a technology product. A serif heading adds warmth, a warm ivory background is easier to look at than pure white, and color appears only where it has a job.

## What each color does

| Token | Job |
| --- | --- |
| `--bg`, `--surface`, `--surface-alt` | Page, cards, and prompt blocks |
| `--text`, `--text-muted` | Main and secondary text |
| `--primary` | Headings, links, and buttons |
| `--accent` | Exercises and examples |
| `--warn` | Things to verify or be careful with |
| `--danger` | Information that must never be entered |
| `--success` | Strong prompts and tips |
| `--border`, `--focus` | Edges, and the ring around the selected control |
| `--on-primary` | Text on buttons |
| `--divider-*` | The cover, module openers, and appendix divider |

Color never carries meaning alone. Every callout also has a label and its own icon shape.

## Type

| Use | Font |
| --- | --- |
| Headings | Source Serif 4 |
| Body and controls | Inter |
| Prompts | JetBrains Mono |

Slide titles are at least 44px, body text at least 24px, and captions at least 18px. Prompts and tool sidebars are at least 20px.

## Re-skin it for a client

1. Open `frontend/assets/css/theme.css`.
2. Change the colors under **Light theme** and **Dark theme**. Use six-digit hex values. The tinted backgrounds update on their own.
3. To change a font, add its WOFF2 files and license to `frontend/assets/fonts/`. Then edit the `@font-face` rules and the `--font-` values. If you rename a preloaded font file, update the `preload` links in the HTML pages.
4. Run `python3 scripts/check-contrast.py`. If a pairing fails, darken the color in the light theme or lighten it in the dark theme.
5. Review `design-system.html`, then make a new PDF of the slides.

The favicon and link preview image are separate files, so replace them by hand.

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
