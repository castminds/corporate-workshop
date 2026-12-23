export const habits = {
    id: 'habits',
    shortTitle: 'Your 30-day plan',
    title: 'Role tracks and a 30-day habit plan',
    goal: {
        minutes: 1,
        objective: `
            Choose three recurring tasks to delegate, and decide how you will
            know whether each one helped.
        `,
        problem: `
            It is easy to leave a workshop and go back to working as before.
            Choosing a task and a date makes a change more likely.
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
            layout: 'steps',
            title: 'Thirty days, one change each week',
            minutes: 1.5,
            steps: [
                ['Week 1: Start', 'One task, twice. Read-only or low stakes.'],
                ['Week 2: Check', 'Use the checklist. Write down each fix.'],
                ['Week 3: Save', 'Keep the best prompt. Add a second task.'],
                ['Week 4: Decide', 'Compare, then keep, change, or drop it.'],
            ],
            callout: {
                type: 'tip',
                text: `
                    Missed a day or a week? Continue where you stopped. There
                    is nothing to catch up on.
                `,
            },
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
        title: 'Choose three tasks and a measure',
        minutes: 4.5,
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
                Three minutes to write, then a minute and a half to share with
                a partner. The role tracks handout has ideas by job. Do the
                calendar step in the room. It is the step that gets skipped.
            `,
            ask: 'What could get in the way, and what will you do then?',
        },
    },
    nextStep: 'Do your first task once before Friday.',
    appendix: [
        {
            layout: 'table',
            title: 'Find your starting point by role',
            minutes: 3,
            headers: ['Track', 'Good first tasks', 'Check before use'],
            rows: [
                ['Sales and service',
                    'Call prep, follow-up drafts',
                    'Prices, promises, names'],
                ['Marketing',
                    'Outlines, channel versions',
                    'Claims, permissions, voice'],
                ['Operations',
                    'Status summaries, action lists',
                    'Dates, owners, dependencies'],
                ['HR and managers',
                    'Onboarding lists, policy questions',
                    'Privacy, fairness'],
                ['All other roles',
                    'Daily brief, summaries',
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
    ],
    mistakes: {
        minutes: 2,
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
};
