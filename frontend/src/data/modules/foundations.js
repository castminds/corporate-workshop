export const foundations = {
    id: 'foundations',
    shortTitle: 'What AI is and isn’t',
    title: 'What AI is and isn’t, plus your company’s rules',
    opener: {
        minutes: 0.5,
        notes: {
            say: `
                This module gives people a working picture of the tool and a
                clear rule for what to keep out of it. Everything later
                depends on both.
            `,
        },
    },
    goal: {
        minutes: 0.5,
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
                will use the same day.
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
                    Nothing in the process guarantees it.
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
            layout: 'table',
            title: 'Fluent is not the same as correct',
            minutes: 1.5,
            headers: ['What you see', 'What it tells you'],
            rows: [
                ['A confident tone', 'Nothing about accuracy'],
                ['A precise number', 'You need to find where it came from'],
                ['A source or link', `
                    Open it. It may not exist, or may say something else
                `],
                ['A long, polished answer', 'There is more to check'],
                ['“I’m not sure”', `
                    Useful, but its absence does not mean certainty
                `],
            ],
            notes: {
                say: `
                    People use confidence as a signal when they listen to
                    each other. That habit misleads us here, because the tone
                    stays the same whether the content is right or wrong. The
                    U.S. standards agency, NIST, calls confidently stated
                    false content “confabulation.” Many people say
                    “hallucination.”
                `,
                ask: 'Which of these has fooled you before, from any source?',
            },
        },
        {
            layout: 'points',
            title: 'Four risks to recognize',
            minutes: 1.5,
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
                    group’s own work if you have it. Overreliance deserves
                    the most time, because it grows as the tool gets better.
                `,
                ask: 'Which one would be hardest to notice in your job?',
            },
        },
        {
            layout: 'table',
            title: 'Match the task to how well you can check it',
            minutes: 1.5,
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
        {
            layout: 'columns',
            title: 'Sort information before you paste it',
            minutes: 1.5,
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
            ],
            footnote: `
                This is a starting point, not legal or security advice. Your
                company’s policy comes first.
            `,
            notes: {
                say: `
                    Removing a name does not always make information
                    anonymous. A job title and a date can still point to one
                    person.
                `,
                watch: `
                    Some companies approve a tool for internal documents, or
                    even for customer records. If yours does, move those items
                    before the session.
                `,
            },
        },
        {
            layout: 'columns',
            title: 'Your company’s rules',
            minutes: 1,
            columns: [
                {
                    label: 'Approved tools',
                    tone: 'tone-blank',
                    items: ['[Add tool names and account types]'],
                },
                {
                    label: 'Our never-enter list',
                    tone: 'tone-blank',
                    items: ['[Add from your policy]'],
                },
                {
                    label: 'Who to ask',
                    tone: 'tone-blank',
                    items: ['[Add a role, channel, or team inbox]'],
                },
            ],
            footnote: `
                Placeholder: replace this slide with your own policy before
                you present.
            `,
            notes: {
                say: `
                    Walk through the employer’s real rules here. If the policy
                    is unfinished, say so, and name who is working on it.
                `,
                ask: 'What is still unclear about these rules?',
                watch: `
                    Questions nobody can answer. Write them down for the
                    sponsor. They are one of the most useful results of the
                    session.
                `,
            },
        },
    ],
    exercise: {
        title: 'sort ten pieces of data',
        minutes: 4.5,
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
                Take two and a half minutes alone, then two minutes in pairs. The reasons
                matter more than the labels.
            `,
            ask: 'Which card caused the most disagreement?',
            watch: `
                Card 10, the salary list without names. Many people call it
                safe. In a small team, job titles identify individuals. The
                answer key explains every card.
            `,
        },
    },
    mistakes: {
        minutes: 0.5,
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
    recap: {
        minutes: 0.5,
        points: [
            'Assistants predict likely text, so confidence proves nothing.',
            'If you cannot check it, bring in someone who can.',
            'Sort the information before you paste it.',
        ],
        nextStep: 'Find your company’s AI policy and save the link.',
        notes: {
            ask: 'What is one thing you will now keep out of the tool?',
        },
    },
};
