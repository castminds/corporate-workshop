export const habits = {
    id: 'habits',
    shortTitle: 'Your 30-day plan',
    title: 'Role tracks and a 30-day habit plan',
    opener: {
        minutes: 0.5,
        notes: {
            say: `
                Everything so far was practice. This module turns it into
                something people will do next week.
            `,
        },
    },
    goal: {
        minutes: 0.5,
        objective: `
            Choose three recurring tasks to delegate, and decide how you will
            know whether each one helped.
        `,
        problem: `
            Workshops fade quickly. Without a specific task and a date, most
            people return to how they worked before.
        `,
        notes: {
            say: `
                Three tasks are for choosing. People start with one of them
                and add the others later.
            `,
        },
    },
    slides: [
        {
            layout: 'table',
            title: 'Find your starting point by role',
            minutes: 1.5,
            headers: ['Track', 'Good first tasks', 'Check before use'],
            rows: [
                ['Sales and customer-facing',
                    'Call prep, follow-up drafts',
                    'Prices, promises, customer names'],
                ['Marketing and communications',
                    'Outlines, versions for each channel',
                    'Claims, permissions, brand voice'],
                ['Operations and projects',
                    'Status summaries, action lists',
                    'Dates, owners, dependencies'],
                ['HR and people managers',
                    'Onboarding lists, policy questions',
                    'Privacy, fairness, a human decision'],
                ['Individual contributors',
                    'Daily brief, long-document summary',
                    'Facts against the source'],
            ],
            notes: {
                say: `
                    Give people a moment to find their row. The role tracks
                    handout has three tasks and a starter prompt for each.
                `,
                watch: `
                    HR and people managers. Performance reviews, hiring, and
                    discipline stay with people, and employee records stay out
                    of unapproved tools.
                `,
            },
        },
        {
            layout: 'columns',
            title: 'Choose a first task that is easy to check',
            minutes: 1,
            columns: [
                {
                    label: 'Start here',
                    tone: 'tone-ask',
                    items: [
                        'You do it every week',
                        'You know what good looks like',
                        'A mistake is easy to fix',
                    ],
                },
                {
                    label: 'Wait for later',
                    items: [
                        'You do it once a year',
                        'Someone else would have to check it',
                        'It uses “ask first” information',
                    ],
                },
                {
                    label: 'Keep with a person',
                    tone: 'tone-stop',
                    items: [
                        'It decides something about someone',
                        'It needs your relationship',
                        'It is on the never-enter list',
                    ],
                },
            ],
            notes: {
                say: `
                    The best first task is a little boring. It repeats, so you
                    can compare results.
                `,
                ask: 'What do you do every week that you could check quickly?',
            },
        },
        {
            layout: 'table',
            title: 'Give each task a measure you can see',
            minutes: 1,
            headers: ['Task', 'Weak measure', 'Useful measure'],
            rows: [
                ['Follow-up emails', '“Save time”',
                    'Sent the same day, no wrong names or dates'],
                ['Weekly status report', '“Better reports”',
                    'No one has to ask who owns an item'],
                ['Daily brief', '“Be more organized”',
                    'First task started within 15 minutes'],
            ],
            footnote: `
                Include quality, not only speed. Fast and wrong costs more
                later.
            `,
            notes: {
                say: `
                    A useful measure is something another person could observe.
                    Write down where you are today, or you will have nothing
                    to compare with.
                `,
            },
        },
        {
            layout: 'steps',
            title: 'Thirty days, one change each week',
            minutes: 1.5,
            steps: [
                ['Week 1: Start', 'One task, twice. Read-only or low stakes.'],
                ['Week 2: Check', 'Use the checklist. Write down each fix.'],
                ['Week 3: Save', 'Keep the best prompt. Add a second task.'],
                ['Week 4: Decide', 'Compare, then keep, change, or drop it.'],
            ],
            footnote: `
                Missed a day or a week? Continue where you stopped. There is
                nothing to catch up on.
            `,
            notes: {
                say: `
                    Thirty days is the length of this plan. It is not a claim
                    about how long habits take, which varies between people.
                `,
                watch: `
                    Ambitious plans. If someone writes down five tasks, ask
                    which one they would keep if the week went badly.
                `,
            },
        },
    ],
    exercise: {
        title: 'choose three tasks and a measure',
        minutes: 5,
        steps: [
            'List three tasks you do every week.',
            'Write a measure for each one that someone else could see.',
            'Circle the easiest to check. That is your first task.',
            'Put it on your calendar, with a check-in 30 days from now.',
        ],
        handout: { file: '30-day-habit-plan', label: '30-day habit plan' },
        success: 'Your first task has a date.',
        notes: {
            say: `
                Three minutes to write, two to share with a partner. Do the
                calendar step in the room. It is the step that gets skipped.
            `,
            ask: 'What could get in the way, and what will you do then?',
        },
    },
    mistakes: {
        minutes: 0.5,
        rows: [
            ['Starting with the hardest task', 'Start with the easiest check'],
            ['Changing five habits at once', 'Add one task at a time'],
            ['Measuring only minutes saved', 'Count corrections as well'],
            ['Quitting after a missed week', 'Pick it up where you left off'],
        ],
        notes: {
            say: `
                Deciding a task is not worth delegating is a useful finding.
                Ask people to report those too.
            `,
        },
    },
    recap: {
        minutes: 0.5,
        points: [
            'Pick a task you repeat and can check.',
            'Decide what success looks like before you start.',
            'Keep, change, or drop it after 30 days.',
        ],
        nextStep: 'Do your first task once before Friday.',
        notes: {
            say: 'Leads into the closing. Keep the energy calm.',
        },
    },
};
