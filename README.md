# AI Assistants at Work

A workshop that teaches non-technical employees to use AI assistants in daily work: what to keep out, how to ask, how to check, and what to leave to a person. It includes a slide deck, printable handouts, a facilitator guide, and an evaluation plan.

Created by Carli Cast, CAST Minds.

**[Open the live site](https://castminds-corporate-workshop.netlify.app)**

![Six slides from the deck: the cover, a data-sorting slide, the six parts of a prompt, a prompt comparison, an exercise, and the verification loop in the dark theme](docs/slides.png)

## At a glance

| | |
| --- | --- |
| **Audience** | Employees in any role, with no technical background |
| **Length** | 90 minutes with the core slides, or a half day with the appendix |
| **Slides** | 56: 37 core and 19 in the appendix |
| **Practice** | 47 of the 90 minutes, across nine exercises that also work on paper |
| **Works with** | Any approved assistant. Sidebars mention Microsoft Copilot, Google Gemini, and ChatGPT |
| **Privacy** | No accounts, cookies, analytics, or stored answers. The browser saves only the light or dark choice |

## Learning outcomes

After the workshop, people can:

1. Explain why a fluent answer can be wrong, and sort information before entering it
2. Write a role profile that fits their work
3. Write a prompt that leaves little to guess
4. Check a draft against its source
5. Delegate a small email or calendar task and review it before anything is saved
6. Build a reusable daily brief
7. Turn meeting notes into actions with owners and dates
8. Choose a technique, and know when to stop
9. Start a 30-day plan with one task and a visible measure

## Slide count by module

| Section | Core | Appendix | Total | Core minutes |
| --- | --- | --- | --- | --- |
| Opening | 2 | 0 | 2 | 3 |
| 1. What AI is and isn't | 5 | 2 | 7 | 14 |
| 2. Personalization | 4 | 2 | 6 | 8 |
| 3. Prompts | 4 | 2 | 6 | 12 |
| 4. Verifying output | 3 | 2 | 5 | 10 |
| 5. Email and calendar | 6 | 2 | 8 | 14 |
| 6. Your day and week | 3 | 2 | 5 | 6 |
| 7. Meetings | 3 | 2 | 5 | 6 |
| 8. Tips and failure modes | 3 | 2 | 5 | 5 |
| 9. Your 30-day plan | 3 | 2 | 5 | 7 |
| Recap | 1 | 0 | 1 | 5 |
| Appendix divider | 0 | 1 | 1 | 0 |
| **Total** | **37** | **19** | **56** | **90** |

Each module has an opener with its objective and problem, one to four teaching slides, and an exercise. Its appendix holds one deeper slide and the common mistakes. Every slide has a `data-tier` of `core` or `appendix`.

After you add or remove a slide, run `node scripts/count_slides.mjs` (Node 22 or later) and paste the result here.

## Run it locally

```bash
python3 -m http.server 8080 --directory frontend
```

Open [localhost:8080](http://localhost:8080). The pages use JavaScript modules, so opening the files directly will not work.

| Key | Action |
| --- | --- |
| Arrow keys | Next and previous slide |
| Esc or O | Overview |
| S | Speaker notes with timing |
| F | Full screen |
| T | Light or dark theme |

## Print to PDF

A PDF of the slides is in `frontend/downloads/`. To make a new one after editing:

1. Open `deck.html?print-pdf` in Chrome or Edge.
2. Print, and choose **Save as PDF**.
3. Set margins to **None** and turn on **Background graphics**.
4. Replace `frontend/downloads/ai-assistants-at-work.pdf`.

Links to handouts will point to the address you printed from, so print from the published site. Handouts print from their own pages with normal settings.

## Deploy to Netlify

1. In Netlify, choose **Add new project**, then import the GitHub repository.
2. Leave the build command empty and set the publish directory to `frontend`. `netlify.toml` already contains both.
3. Do not add environment variables. None are needed.
4. Before you share the address, check the project's access settings. A new site may be visible to anyone with the link.

## Customize it for a client

| Change | Where |
| --- | --- |
| Company policy, approved tools, and contact | The `callout` on "Sort information before you paste it" in `frontend/src/data/modules/foundations.js` |
| Slide text, timing, and speaker notes | `frontend/src/data/modules/`, one file per module |
| Cover, opening, and recap | `frontend/src/data/frame.js` |
| Tool sidebars | `tools` in `personalization.js` and `delegation.js` |
| Colors and type | `frontend/assets/css/theme.css`, following [DESIGN.md](DESIGN.md) |
| Logo | `logo-black.svg` for the light theme and `logo-white.svg` for the dark theme, in `frontend/assets/images/` |
| Favicon, slide preview, and link preview image | `frontend/assets/images/`, which hold their own copies of the colors |
| Address of the link preview image | `og:image` in `index.html` and `deck.html` |
| Handouts | Markdown files in `frontend/handouts/`, then run the command below |

```bash
pip install markdown
```

```bash
python3 scripts/build_handouts.py
```

Before you publish, check for contact details, access keys, tracking links, and broken links:

```bash
python3 scripts/check_content.py
```

## Color contrast

```bash
python3 scripts/check-contrast.py
```

The script reads `theme.css` and tests every text, control, and background pairing in both themes. Normal text needs 4.5:1, and focus rings need 3:1. It exits with an error if any pairing fails. Current output:

```text
Light: 67 of 67 pairs pass. Lowest text contrast is 4.76:1, --accent on --accent-tint.
Dark: 67 of 67 pairs pass. Lowest text contrast is 7.07:1, --danger on --danger-tint.
```

Bright yellow, green, and gold are used only as fills. Text on them is black, and green or gold labels use a darker shade.

## Project structure

```text
frontend/               Everything Netlify publishes
  index.html            Home page
  deck.html             Slide deck
  design-system.html    Every color, type style, and component in both themes
  assets/
    css/theme.css       All colors, type, and components
    css/                Layout for each kind of page
    fonts/              The Inter font and its license
    images/             Logos, favicon, slide preview, and link preview image
  downloads/            PDF of the slides
  handouts/             Nine handouts, each in Markdown and HTML
  src/
    components/         Slide layouts, diagrams, menu, and time chart
    data/               All slide content, one file per module
    pages/              Script for each page
    utils/              Timing and slide counts
  vendor/reveal/        Reveal.js 6.0.2, unmodified
scripts/                Contrast, content, and slide checks, and the handout
                        builder
DESIGN.md               Design reasons and how to re-skin the site
FACILITATOR.md          Agendas, room setup, and discussion questions
EVALUATION.md           Rubric, surveys, and knowledge check
SOURCES.md              Sources, their limits, and product pages
```

## Decisions

- **No build step.** The site is plain HTML, CSS, and JavaScript, so it can be edited and published without installing anything.
- **No empty folders.** Folders such as `api`, `hooks`, `redux`, and `context` belong to larger React apps. This site has no server or shared state.
- **Everything published is in `frontend`.** That includes the handouts and Reveal.js, so the guides and scripts stay out of the public site.
- **Mistakes are in the appendix.** This protects practice time in 90 minutes. Each exercise slide links to them.
- **One theme file.** Slides, handouts, and the home page share `theme.css`. Files served to visitors sit in `frontend/assets`, because Netlify publishes only `frontend`.
- **Yellow means practice.** Black opens a module, and gray marks common mistakes. In the dark theme, a yellow bar marks practice. Each slide also says what it is in words.
- **Short fades only.** They turn off for people who prefer reduced motion, and every step then shows at once.
- **No typing effect.** The design brief allowed one. Showing prompts in steps already does that job with less movement.

## Sources and limitations

[SOURCES.md](SOURCES.md) lists the source for each research claim and what that source does not show. The slides contain no research statistics.

- The workshop has not yet been evaluated with participants. Timings are planned, not measured.
- It is general education, not legal, security, medical, or HR advice. Company policy takes priority.
- AI tools change quickly. Confirm product details in the vendor's documentation before each session.
- The same prompt can produce different results, so exercise outputs will vary.
- All people, companies, messages, and results in the exercises are invented.

## License

| Covers | License |
| --- | --- |
| Code: HTML structure, CSS, JavaScript, and Python | MIT, in [LICENSE](LICENSE) |
| Content: slide text, speaker notes, handouts, and guides | CC BY 4.0, in [LICENSE-CONTENT](LICENSE-CONTENT) |
| Reveal.js | MIT, in `frontend/vendor/reveal/LICENSE` |
| Inter font | SIL Open Font License, in `frontend/assets/fonts/` |

The split lets others reuse the code freely, and reuse the teaching material with credit to the author. Slide text sits inside JavaScript files. The wording there is content, and the code around it is MIT.
