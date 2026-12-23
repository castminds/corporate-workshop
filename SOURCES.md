# Sources and TODOs

The slides contain no statistics from research. The numbers that do appear, such as the likelihood chart in module 1 and the pilot results in Part D, are invented for teaching and labeled that way.

## Supported claims

| Claim | Where | Primary source |
| --- | --- | --- |
| Generative AI can state false content confidently, which NIST calls "confabulation" | Module 1, "Four risks," speaker notes | NIST AI 600-1 (2024). [doi.org/10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1) |
| Bias, data privacy, and overreliance are recognized risks | Module 1, "Four risks" | NIST AI 600-1, same document |
| Outside content can carry instructions that change what an assistant does | Module 5, appendix | [OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), and NIST AI 600-1 |
| Least privilege and human approval reduce that risk | Module 5 | OWASP LLM01:2025, same page |

## TODO: claims that need a primary source

These are written as general guidance or reasonable inference. Add a source before you present any of them as an established finding.

- [ ] **TODO** Module 1: a language model builds text by scoring likely next pieces. Cite a technical paper or textbook.
- [ ] **TODO** Module 1, speaker notes: people use confidence as a signal of accuracy, and overreliance grows as tools improve.
- [ ] **TODO** Module 1 and Part A: removing names may not make data anonymous. Cite a privacy regulator or re-identification research.
- [ ] **TODO** Module 3, appendix: starting a new chat can work better than correcting a long one.
- [ ] **TODO** Module 4, appendix, speaker notes: asking "Are you sure?" can make an assistant change a correct answer.
- [ ] **TODO** Module 6: a long list with no order makes starting harder.
- [ ] **TODO** Module 9: most people return to earlier habits after a workshop without a specific plan.
- [ ] **TODO** Module 9, speaker notes: the time a habit takes to form varies between people.

## TODO: product details to confirm

- [ ] **TODO** Module 2, appendix: instruction and memory settings in Microsoft Copilot, Google Gemini, and ChatGPT.
- [ ] **TODO** Module 5: email and calendar connections in the same three tools, and who can turn them on.

Both slides say "Verify in your tool, interfaces change." Confirm them in vendor documentation for the client's plan.

## TODO: optional statistics

Add these only with a primary document, the date, the population studied, and its limits.

- [ ] **TODO** [Statistic: share of employees using AI at work. Source: ______]
- [ ] **TODO** [Statistic: effect of AI assistance on quality or speed for a comparable task. Source: ______]
- [ ] **TODO** [Statistic: client's own baseline, such as time spent on follow-ups. Source: ______]

Two studies to read first:

- Dell'Acqua, F., et al. *Navigating the Jagged Technological Frontier.* Organization Science. [doi.org/10.1287/orsc.2025.21838](https://doi.org/10.1287/orsc.2025.21838)
- Lee, H.-P., et al. (2025). *The Impact of Generative AI on Critical Thinking.* CHI '25. [doi.org/10.1145/3706598.3713778](https://doi.org/10.1145/3706598.3713778). It relies on self-reports and shows an association, not a cause.
