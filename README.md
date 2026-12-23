# CAST Minds Professional Learning

A portfolio site for corporate training and AI education. It offers a downloadable 90-minute workshop, **Working with AI, Keeping Your Judgment**, and an interactive exercise taken from it.

![Opening of the site with the headline "AI training that teaches people to check the answer"](docs/website.png)

## At a glance

| | |
| --- | --- |
| **Audience** | Workplace teams with no technical background, and the people who plan their training |
| **Deck** | 16 editable slides with timed facilitator notes, in PowerPoint and PDF |
| **Exercise** | Compare an AI summary with its source and mark what does not hold up |
| **Privacy** | No cookies, analytics, or sign-up. Exercise answers stay in the browser |
| **Built with** | HTML, CSS, and JavaScript, with no build step |

## Run it locally

```bash
python3 -m http.server 8080 --directory frontend
```

Open [localhost:8080](http://localhost:8080).

## Project structure

```text
frontend/               Website published by Netlify
  index.html
  downloads/            Workshop deck in PowerPoint and PDF
  src/
    assets/             Font, slide previews, images, and styles
    components/         Practice exercise and slide preview controls
    data/               Sentences and feedback for the exercise
    main.js
docs/                   README image
```

## Update the deck

1. Edit `frontend/downloads/working-with-ai-workshop.pptx`.
2. Export it as a PDF with the same file name.
3. Export the slides as images, convert them to WebP at 1280 by 720, and replace the files in `frontend/src/assets/images/slides/`.
4. If a slide title changes, update its `alt` text in `frontend/index.html`.
5. If slide 10 or 11 changes, make the same change in `frontend/src/data/summaryClaims.js`.

## Learning design

| Skill | Practice | Evidence of learning |
| --- | --- | --- |
| Predict where a tool may mislead | Sort a real task by how easily it can be checked | A placement with a reason |
| Brief the tool | Rewrite a vague request and trade with a partner | A brief the partner can act on |
| Check the answer | Mark up a summary against its source | Unsupported claims found and explained |
| Decide what stays out and who is responsible | Sort information and match review to the stakes | One task, one check, and one owner |

The exercise includes two sentences that are correct. Marking everything is therefore not a safe strategy, and learners have to confirm claims as well as doubt them.

## Sources

- Dell'Acqua, F., et al. (2023). *Navigating the Jagged Technological Frontier*. Harvard Business School Working Paper 24-013. Later published in *Organization Science*. [doi.org/10.1287/orsc.2025.21838](https://doi.org/10.1287/orsc.2025.21838)
- Lee, H.-P., et al. (2025). *The Impact of Generative AI on Critical Thinking*. CHI '25. [doi.org/10.1145/3706598.3713778](https://doi.org/10.1145/3706598.3713778)
- National Institute of Standards and Technology. (2024). *Generative Artificial Intelligence Profile*. NIST AI 600-1. [doi.org/10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1)

The site font is Hanken Grotesk, used under the SIL Open Font License in `frontend/src/assets/fonts/LICENSE.txt`.
