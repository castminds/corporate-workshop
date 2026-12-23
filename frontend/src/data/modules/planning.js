export const planning = {
    id: 'planning',
    shortTitle: 'Your day and week',
    title: 'Organize your day and work week',
    opener: {
        minutes: 0.5,
        notes: {
            say: `
                This module is about deciding less often. The plan can be
                imperfect and still help.
            `,
        },
    },
    goal: {
        minutes: 0.5,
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
            minutes: 1,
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
        {
            layout: 'prompt',
            title: 'A weekly plan that fits the time you have',
            minutes: 1,
            prompt: [
                '“Help me plan Monday to Friday.',
                `My fixed meetings are [list]. My deadlines are [list]. I have
                about [number] hours of open time.`,
                `Estimate each task, then tell me what does not fit. Do not
                squeeze it in.`,
                `Suggest what to move, shorten, or ask for help with. Put my
                hardest task in [time of day].”`,
            ],
            aside: [
                ['Open time', 'Count the hours left after meetings.'],
                ['What does not fit', 'Find out on Monday, not on Friday.'],
                ['Estimates', 'They are guesses. Correct them as you learn.'],
            ],
            notes: {
                say: `
                    The assistant does not know how long your work takes. Its
                    estimates are a starting point, and yours are better.
                `,
                ask: 'How many hours were unplanned in your last week?',
            },
        },
        {
            layout: 'table',
            title: 'Sort tasks by what happens if you wait',
            minutes: 1,
            headers: ['If the task', 'Then', 'The assistant can'],
            rows: [
                ['Is due soon and has consequences', 'Do it first',
                    'Break it into steps'],
                ['Matters, with time left', 'Put it on the calendar',
                    'Draft an outline'],
                ['Belongs with someone else', 'Ask or hand it over',
                    'Draft the message'],
                ['Has no real consequence', 'Drop it or set a review date',
                    'Keep a “not now” list'],
            ],
            notes: {
                say: `
                    The assistant can sort by due date. It cannot see office
                    politics, a colleague’s bad week, or what your manager
                    said in the hallway. You make the final order.
                `,
            },
        },
        {
            layout: 'schedule',
            title: 'Block time for the work, not only the meetings',
            minutes: 1,
            blocks: [
                { time: '9:00', label: 'Plan', detail: 'Brief, inbox', length: 1 },
                {
                    time: '10:00',
                    label: 'Focus',
                    detail: 'Finish the February count',
                    length: 2,
                    isFocus: true,
                },
                { time: '12:00', label: 'Lunch', detail: 'Away', length: 1 },
                {
                    time: '1:00',
                    label: 'Meetings',
                    detail: 'Team sync, project review',
                    length: 2,
                },
                { time: '3:00', label: 'Replies', detail: 'Email', length: 1 },
                { time: '4:00', label: 'Buffer', detail: 'Spillover', length: 1 },
            ],
            footnote: `
                Leave a buffer. When something runs over, the plan bends and
                you do not have to rebuild it.
            `,
            notes: {
                say: `
                    Wider blocks take more time. The yellow block is the one
                    to protect. Put it where your energy is best, which may
                    not be the morning.
                `,
                ask: 'When in the day do you do your best thinking?',
            },
        },
        {
            layout: 'prompt',
            title: 'A shutdown summary that lets you stop',
            minutes: 1,
            prompt: [
                '“Help me close the day. Ask me, one at a time:',
                'What did I finish? What is still open? Who is waiting on me?',
                `Then write three lines: what is done, the first step
                tomorrow, and one message I owe someone.`,
                'Do not add new tasks.”',
            ],
            aside: [
                ['One at a time', 'Short questions are easier at 5:00.'],
                ['First step tomorrow', 'You start without deciding again.'],
                ['No new tasks', 'The purpose is to finish.'],
            ],
            notes: {
                say: `
                    Save the three lines and paste them into the next daily
                    brief. That is the whole system.
                `,
            },
        },
    ],
    exercise: {
        title: 'build your daily brief',
        minutes: 3,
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
    mistakes: {
        minutes: 0.5,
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
    recap: {
        minutes: 0.5,
        points: [
            'Three priorities, one first step, and a list of what can wait.',
            'Ask what does not fit before the week begins.',
            'End the day by writing down where to start tomorrow.',
        ],
        nextStep: 'Run your daily brief on three workdays.',
        notes: {
            say: `
                Three days is enough to tell whether it helps. If it does not,
                drop it.
            `,
        },
    },
};
