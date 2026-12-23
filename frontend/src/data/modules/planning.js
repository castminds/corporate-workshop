export const planning = {
    id: 'planning',
    shortTitle: 'Your day and week',
    title: 'Organize your day and work week',
    goal: {
        minutes: 1,
        objective: `
            Build a reusable prompt that turns your calendar and task list
            into a short, realistic plan.
        `,
        problem: `
            Deciding what to do first takes energy, and it happens again every
            morning. A long list with no order makes starting harder.
        `,
        notes: {
            ask: 'What usually decides the first thing you do in a day?',
        },
    },
    slides: [
        {
            layout: 'prompt',
            title: 'A daily brief you can reuse',
            minutes: 1.5,
            prompt: [
                '“Here are my calendar and task list for today.',
                `Give me: my three priorities with a reason for each, the
                first small step for the first one, and anything that
                conflicts.`,
                'List what can wait. Leave at least one hour unplanned.',
                `Use only what I gave you, and ask if a due date is missing.
                Keep it under 150 words.”`,
            ],
            aside: [
                ['Three priorities', 'A longer list is harder to start.'],
                ['First small step', 'It should take under ten minutes.'],
                ['What can wait', 'You are allowed to stop thinking about it.'],
            ],
            notes: {
                say: `
                    Point out the line about what can wait. For many people it
                    is the most useful part, because it closes open questions.
                `,
                watch: `
                    Task lists can include client names or personal matters.
                    Remind people to sort the information first.
                `,
            },
        },
    ],
    exercise: {
        title: 'build your daily brief',
        minutes: 3.5,
        steps: [
            'Copy the daily brief prompt from the prompt library.',
            'Change one line so it fits how you work.',
            'Run it with the calendar and task list in Part F.',
            'Check the result. Did it miss a deadline or a conflict?',
        ],
        handout: { file: 'practice-materials', label: 'Practice, Part F' },
        success: 'You have a prompt you can reuse tomorrow.',
        notes: {
            say: `
                On paper, choose the three priorities yourself and compare
                with a partner.
            `,
            watch: `
                The reply to Marcus takes five minutes but is due at 10:00.
                Plans that rank by size of task will miss it.
            `,
        },
    },
    nextStep: 'Run your daily brief on three workdays.',
    appendix: [
        {
            layout: 'table',
            title: 'Four more prompts for the work week',
            minutes: 3,
            headers: ['Use it for', 'Ask the assistant to'],
            rows: [
                ['Weekly plan', `
                    Compare my tasks with my open hours, and tell me what does
                    not fit
                `],
                ['Priority triage', `
                    Sort tasks into do first, schedule, hand off, and drop,
                    with a reason for each
                `],
                ['Time-blocking', `
                    Put my hardest task in [time of day], and leave one hour
                    open as a buffer
                `],
                ['Shutdown summary', `
                    Ask what is done and what is open, then write my first
                    step for tomorrow
                `],
            ],
            footnote: 'The full prompts are in the prompt library.',
            notes: {
                say: `
                    The assistant can sort by due date. It cannot see a
                    colleague’s bad week or what your manager said in the
                    hallway, so you make the final order. Its time estimates
                    are guesses, and yours are better.
                `,
                ask: 'When in the day do you do your best thinking?',
            },
        },
    ],
    mistakes: {
        minutes: 2,
        rows: [
            ['Planning every minute', 'Leave at least one hour open'],
            ['Accepting its time estimates', 'Use how long it took last time'],
            ['Rebuilding the system each week',
                'Keep one prompt and change one line'],
            ['Planning in place of starting',
                'Stop at five minutes and take the first step'],
        ],
        notes: {
            say: `
                Planning can become a way to avoid the task. A time limit on
                planning is part of the method.
            `,
        },
    },
};
