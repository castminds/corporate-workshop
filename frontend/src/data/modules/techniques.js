export const techniques = {
    id: 'techniques',
    shortTitle: 'Tips and failure modes',
    title: 'Tips, tricks, and failure modes',
    opener: {
        minutes: 0.5,
        notes: {
            say: `
                These are small moves that improve results, plus the signs
                that it is time to stop.
            `,
        },
    },
    goal: {
        minutes: 0.5,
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
            minutes: 1,
            headers: ['If', 'Try', 'For example'],
            rows: [
                ['The first idea is dull', 'Ask for options',
                    '“Give me three versions and the tradeoff of each.”'],
                ['The level is wrong', 'Name the reader',
                    '“Explain this to a new hire in finance.”'],
                ['The view is narrow', 'Assign a role',
                    '“Read this as a skeptical customer.”'],
                ['It misses details', 'Show an example',
                    '“Follow the structure of this sample.”'],
                ['It assumes too much', 'Ask for questions first',
                    '“Ask me three questions before you write.”'],
            ],
            notes: {
                say: `
                    A role changes the angle and the vocabulary. It does not
                    give the assistant that person’s expertise.
                `,
                ask: 'Which one have you not tried?',
            },
        },
        {
            layout: 'prompt',
            title: 'Ask it to criticize its own draft',
            minutes: 1,
            prompt: [
                '“Review the draft you just wrote as a careful editor.',
                `List the three weakest points. For each one, quote the
                sentence, say what is wrong, and suggest a change.`,
                `Then list every claim that came from outside the text I gave
                you.`,
                'Do not rewrite it yet.”',
            ],
            aside: [
                ['What it catches', 'Vague wording, gaps, and weak structure'],
                ['What it misses', 'Errors it has no way to know about'],
                ['Why wait', 'You choose which changes to accept.'],
            ],
            notes: {
                say: `
                    Self-critique improves drafts. It does not replace the
                    source check from module 4.
                `,
                watch: `
                    It will always find something, because you asked it to.
                    People are free to ignore weak suggestions.
                `,
            },
        },
        {
            layout: 'steps',
            title: 'Break a big task into steps you can check',
            minutes: 1,
            steps: [
                ['Outline', 'Ask for a structure. Fix it before any writing.'],
                ['One section', 'Draft a single part and correct it.'],
                ['Continue', 'Use the corrected part as the example.'],
                ['Combine', 'Check that facts and terms still agree.'],
            ],
            footnote: `
                When a prompt works, save it with a note about when to use it.
                That is your prompt library.
            `,
            notes: {
                say: `
                    A mistake in the outline costs a minute. The same mistake
                    in a finished report costs an afternoon.
                `,
            },
        },
        {
            layout: 'points',
            title: 'Stop and do it yourself when',
            minutes: 0.5,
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
    exercise: {
        title: 'get options, then a critique',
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
    mistakes: {
        minutes: 0.5,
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
    recap: {
        minutes: 0.5,
        points: [
            'Ask for options before you settle.',
            'Use critique to improve a draft, not to verify it.',
            'Decide in advance when you will stop.',
        ],
        nextStep: 'Save three prompts that worked, with a note on each.',
        notes: {
            say: 'The prompt library handout has 20 to start from.',
        },
    },
};
