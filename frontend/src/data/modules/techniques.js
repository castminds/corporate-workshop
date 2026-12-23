export const techniques = {
    id: 'techniques',
    shortTitle: 'Tips and failure modes',
    title: 'Tips, tricks, and failure modes',
    goal: {
        minutes: 1,
        objective: `
            Choose a technique that fits the problem, and recognize when to
            finish the task yourself.
        `,
        problem: `
            People either accept the first answer or keep adjusting it long
            after it stopped saving time.
        `,
        notes: {
            ask: `
                Has anyone spent longer fixing an answer than the task would
                have taken?
            `,
        },
    },
    slides: [
        {
            layout: 'table',
            title: 'Match the technique to the problem',
            minutes: 1.5,
            headers: ['If', 'Try', 'For example'],
            rows: [
                ['The first idea is dull', 'Ask for options',
                    '“Give me three versions and the tradeoffs.”'],
                ['The level is wrong', 'Name the reader',
                    '“Explain this to a new hire in finance.”'],
                ['The view is narrow', 'Assign a role',
                    '“Read this as a skeptical customer.”'],
                ['The draft is weak', 'Ask for a critique',
                    '“Name the three weakest points.”'],
                ['The task is large', 'Break it into steps',
                    '“Outline it first. Stop there.”'],
            ],
            callout: {
                type: 'tip',
                text: 'When a prompt works, save it and note when to use it.',
            },
            notes: {
                say: `
                    A role changes the angle and the vocabulary. It does not
                    give the assistant that person’s expertise. Critique
                    improves a draft, but it does not replace checking the
                    source.
                `,
                ask: 'Which one have you not tried?',
            },
        },
    ],
    exercise: {
        title: 'Get options, then a critique',
        minutes: 2.5,
        steps: [
            'Choose a prompt you wrote today.',
            'Ask for two more versions and the tradeoff of each.',
            'Ask for the weakest point in the one you prefer.',
            'Decide: use it, edit it, or do it by hand.',
        ],
        handout: { file: 'prompt-library', label: 'Prompt library' },
        success: 'You made a decision and can say why.',
        notes: {
            say: `
                On paper, trade drafts with a partner and name one weak point
                and one thing to keep.
            `,
            ask: 'Who decided to do it by hand? What told you?',
        },
    },
    nextStep: 'Save three prompts that worked, with a note on each.',
    appendix: [
        {
            layout: 'points',
            title: 'Stop and do it yourself when',
            minutes: 3,
            items: [
                ['Three tries failed', 'More attempts rarely fix it.'],
                ['Checking takes longer', 'The time you saved is gone.'],
                ['The thinking is the point', `
                    You need to understand it, not only deliver it.
                `],
                ['It needs your voice', `
                    Condolences, apologies, feedback, and thanks.
                `],
            ],
            notes: {
                say: `
                    Stopping is a skill. Doing something by hand after a fair
                    test is not a failure to adopt the tool.
                `,
            },
        },
    ],
    mistakes: {
        minutes: 2,
        rows: [
            ['Accepting the first answer', 'Ask for two more and compare'],
            ['Adjusting without end', 'Set a limit of three tries'],
            ['Trusting a role to add expertise',
                'Have a real expert check the result'],
            ['Losing prompts that worked', 'Save them in one place'],
        ],
        notes: {
            say: `
                For anyone who tends to get absorbed, suggest a visible timer.
                Decide what “good enough” means before starting.
            `,
        },
    },
};
