# Sources

The slides contain no statistics from research. The numbers that do appear, such as the likelihood chart in module 1 and the pilot results in Part D, are invented for teaching and labeled that way.

Links and product details were last checked on December 23, 2026.

## Research and standards

| Claim | Where | Source | Limits |
| --- | --- | --- | --- |
| A language model builds text by scoring possible next pieces | Module 1 | Jurafsky and Martin, [*Speech and Language Processing*, chapter 7](https://web.stanford.edu/~jurafsky/slp3/7.pdf) (draft, August 2026) | A textbook explanation. Assistants add other steps, such as search |
| Generative AI can state false content confidently, which NIST calls "confabulation" | Module 1, "Four risks," speaker notes | [NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1) (2024) | Guidance on risks, not a measure of how often it happens |
| Bias, data privacy, and overreliance are recognized risks | Module 1, "Four risks" | NIST AI 600-1, same document | Same as above |
| People can overestimate how accurate an assistant's answer is | Module 1, "Four risks" | Steyvers et al. (2025), [*Nature Machine Intelligence*](https://doi.org/10.1038/s42256-024-00976-7) | Tested with multiple-choice and short-answer questions, not workplace tasks |
| Overreliance can grow as a tool gets better | Module 1, "Four risks," speaker notes | Dell'Acqua (2022), *Falling Asleep at the Wheel*, described by [Harvard Business School](https://aiinstitute.hbs.edu/is-ai-making-your-team-lazy/) | One working paper, with 181 recruiters reviewing résumés |
| Removing names may not make information anonymous | Module 1, module 1 appendix, and Part A | Rocher et al. (2019), [*Nature Communications*](https://doi.org/10.1038/s41467-019-10933-3), and the EU [Opinion 05/2014 on Anonymisation Techniques](https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2014/wp216_en.pdf) | Both focus on datasets, not single emails or documents |
| Starting a new chat can work better than correcting a long one | Module 3, appendix, speaker notes | Laban et al. (2025), [*LLMs Get Lost in Multi-Turn Conversation*](https://arxiv.org/abs/2505.06120) | A preprint using simulated chats. It supports the advice, but did not test it in offices |
| Asking "Are you sure?" can make an assistant change a correct answer | Module 4, appendix, speaker notes | Laban et al. (2023), [*Are You Sure?*](https://arxiv.org/abs/2311.08596), and Sharma et al. (2023), [*Towards Understanding Sycophancy*](https://arxiv.org/abs/2310.13548) | Preprints that tested models from 2023. Newer ones may behave differently |
| Outside content can carry instructions that change what an assistant does | Module 5, appendix | [OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), and NIST AI 600-1 | Security guidance, not a measure of how often it happens |
| Least privilege and human approval reduce that risk | Module 5 | OWASP LLM01:2025, same page | They reduce the risk but do not remove it |
| Choosing a task and a date makes a change after training more likely | Module 9 | Friedman and Ronen (2015), [*European Journal of Social Psychology*](https://doi.org/10.1002/ejsp.2114) | Two small experiments, with 37 and 28 people. Neither was about AI |
| The time a habit takes to form varies between people | Module 9, speaker notes | Lally et al. (2010), [*European Journal of Social Psychology*](https://doi.org/10.1002/ejsp.674) | 96 volunteers and daily health habits, not work tasks |

## Teaching judgment

Everything else is practical advice from the author, not a research finding. That includes the six parts of a prompt, the three information groups, the order of permissions, the timings, and the 30-day schedule.

## Product pages

Names and menus change often, and a company can turn features off. Check these pages for the client's own plan before each session.

| Tool | Instructions and memory (module 2) | Email and calendar (module 5) |
| --- | --- | --- |
| Microsoft Copilot | [Custom instructions](https://support.microsoft.com/en-us/microsoft-365-copilot/customize-how-microsoft-365-copilot-responds-to-you) and [memory controls](https://learn.microsoft.com/en-us/copilot/manage/copilot-personalization-memory). An administrator can turn memory off | [Data and privacy](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy). It uses emails, chats, and documents the person already has permission to access |
| Google Gemini | [Personalization](https://support.google.com/gemini/answer/16598623). Google says it needs a personal account, not a work or school one | [Workspace access](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-google-apps-in-gemini-on-or-off). An administrator controls it, and it is on by default |
| ChatGPT | [Custom instructions](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) and [memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt) | [Connected apps](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt). In a company workspace, an administrator can disable them |

## Further reading

- Dell'Acqua, F., et al. *Navigating the Jagged Technological Frontier.* Organization Science. [doi.org/10.1287/orsc.2025.21838](https://doi.org/10.1287/orsc.2025.21838)
- Lee, H.-P., et al. (2025). *The Impact of Generative AI on Critical Thinking.* CHI '25. [doi.org/10.1145/3706598.3713778](https://doi.org/10.1145/3706598.3713778). It relies on self-reports and shows an association, not a cause.
