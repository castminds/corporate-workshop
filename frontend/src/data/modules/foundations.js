export const foundations = {
    id: 'foundations',
    shortTitle: 'What AI is and isn’t',
    title: 'What AI is and isn’t, plus your company’s rules',
    goal: {
        minutes: 1,
        objective: `
            Explain why a fluent answer can be wrong, and sort information
            into what you can enter, ask about, or keep out.
        `,
        problem: `
            People either trust the tool too much or avoid it entirely. Both
            usually come from not knowing how it works or what is allowed.
        `,
        notes: {
            say: `
                Read the objective aloud. The sorting skill is the one people
                will use the same day, and every later module depends on it.
            `,
        },
    },
    slides: [
        {
            layout: 'bars',
            title: 'An assistant writes by predicting likely text',
            minutes: 1.5,
            lead: '“The quarterly report is due on ___”',
            caption: 'Chance of each next word (%), invented for teaching',
            bars: [
                ['Friday', 38],
                ['Monday', 24],
                ['the 15th', 17],
                ['Thursday', 12],
                ['time', 9],
            ],
            notes: {
                say: `
                    These numbers are invented to show the idea. A language
                    model scores possible next pieces of text and builds an
                    answer one piece at a time. Likely text is often correct.
                    Nothing in the process guarantees it, and the tone sounds
                    just as sure when the answer is wrong.
                `,
                ask: `
                    What would the assistant need in order to finish this
                    sentence correctly for our team?
                `,
                watch: `
                    The answer you want is “our calendar.” Some tools can
                    search the web or read files. That gives them better
                    material, and people still have to check the result.
                `,
            },
        },
        {
            layout: 'points',
            title: 'Four risks to recognize',
            minutes: 2,
            items: [
                ['Hallucination', `
                    It invents a policy number, a quote, or a source.
                `],
                ['Bias', `
                    It describes a “typical” leader, customer, or applicant
                    in ways that favor some people over others.
                `],
                ['Data leakage', `
                    Private information goes somewhere your company did not
                    approve.
                `],
                ['Overreliance', `
                    You stop checking because the last ten answers were fine.
                `],
            ],
            notes: {
                say: `
                    Give each risk one sentence and one example from the
                    group’s own work if you have it. NIST, the U.S. standards
                    agency, calls hallucination “confabulation.” Overreliance
                    deserves the most time, because it grows as the tool gets
                    better.
                `,
                ask: 'Which one would be hardest to notice in your job?',
            },
        },
        {
            layout: 'columns',
            title: 'Sort information before you paste it',
            minutes: 2.5,
            columns: [
                {
                    label: 'OK to enter',
                    items: [
                        'Public information',
                        'Invented examples',
                        'General how-to questions',
                    ],
                },
                {
                    label: 'Ask first',
                    tone: 'tone-ask',
                    items: [
                        'Internal documents',
                        'Project plans and meeting notes',
                        'Contracts and supplier details',
                    ],
                },
                {
                    label: 'Never enter',
                    tone: 'tone-stop',
                    items: [
                        'Passwords and access keys',
                        'Customer or employee records',
                        'Health, pay, or legal matters',
                    ],
                },
                {
                    label: 'Your policy',
                    tone: 'tone-blank',
                    items: [
                        '[Approved tools]',
                        '[Extra rules]',
                        '[Who to ask]',
                    ],
                },
            ],
            footnote: `
                A starting point, not legal or security advice. Your company’s
                policy comes first, so fill in the last box before you
                present.
            `,
            notes: {
                say: `
                    Removing a name does not always make information
                    anonymous. A job title and a date can still point to one
                    person.
                `,
                ask: 'What is still unclear about our own rules?',
                watch: `
                    Questions nobody can answer. Write them down for the
                    sponsor. Also, some companies approve a tool for internal
                    documents, or even for customer records. If yours does,
                    move those items before the session.
                `,
            },
        },
    ],
    exercise: {
        title: 'sort ten pieces of data',
        minutes: 7,
        steps: [
            'Read the ten data cards in Part A.',
            'Mark each one: OK to enter, ask first, or never enter.',
            'Compare with a partner. Talk about any card you disagree on.',
            'Choose one card to raise with your manager or IT team.',
        ],
        handout: { file: 'practice-materials', label: 'Practice, Part A' },
        success: 'You can give a reason for every card.',
        notes: {
            say: `
                Take three minutes alone, three in pairs, and one with the
                whole group. The reasons matter more than the labels.
            `,
            ask: 'Which card caused the most disagreement?',
            watch: `
                Card 10, the salary list without names. Many people call it
                safe. In a small team, job titles identify individuals. The
                answer key explains every card.
            `,
        },
    },
    nextStep: 'Find your company’s AI policy and save the link.',
    appendix: [
        {
            layout: 'table',
            title: 'Match the task to how well you can check it',
            minutes: 3,
            headers: ['Situation', 'What to do', 'Example'],
            rows: [
                ['Easy to check', 'Use the assistant freely',
                    'Rewording a message'],
                ['Takes work to check', 'Use it, and plan time to verify',
                    'Summarizing a long report'],
                ['You cannot check it', 'Bring in someone who can',
                    'Interpreting a contract clause'],
                ['It affects a person', 'A person decides',
                    'Hiring, pay, or discipline'],
            ],
            notes: {
                say: `
                    The question is not whether the task is hard. It is
                    whether you could tell if the answer were wrong.
                `,
                ask: 'Name one task from this week. Which row is it in?',
                watch: `
                    Two people may place the same task in different rows
                    because one has the expertise to check it. That is a
                    correct result.
                `,
            },
        },
    ],
    mistakes: {
        minutes: 2,
        rows: [
            ['Trusting an answer because it sounds sure',
                'Ask where each claim came from'],
            ['Deleting names and calling it anonymous',
                'Ask who could still recognize the person'],
            ['Using a personal account for work',
                'Use the tool your company approved'],
            ['Guessing at the policy', 'Ask, and share the answer'],
        ],
        notes: {
            say: `
                Pick the one mistake that fits this group best and give it an
                example. You do not need to read them all.
            `,
        },
    },
};
