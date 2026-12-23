export const prompts = {
    id: 'prompts',
    shortTitle: 'Prompts',
    title: 'Writing effective prompts',
    opener: {
        minutes: 0.5,
        notes: {
            say: `
                A prompt is a set of instructions for someone who is capable
                but has never met you. That is all the theory you need.
            `,
        },
    },
    goal: {
        minutes: 0.5,
        objective: `
            Turn a vague request into a prompt with a clear task, context,
            limits, format, audience, and definition of done.
        `,
        problem: `
            Short requests get generic answers. People then conclude the tool
            is not useful, when it was missing information it had no way to
            know.
        `,
        notes: {
            ask: `
                Think of a disappointing answer you received. What did the
                assistant not know?
            `,
        },
    },
    slides: [
        {
            layout: 'points',
            title: 'Six parts of a useful prompt',
            minutes: 2,
            items: [
                ['Task', 'What you want done, starting with a verb'],
                ['Context', 'What a new colleague would need to know'],
                ['Constraints', 'Limits, facts to use, and things to avoid'],
                ['Format', 'The shape and length of the answer'],
                ['Audience', 'Who will read it and what they already know'],
                ['Success criteria', 'How you will judge whether it worked'],
            ],
            notes: {
                say: `
                    You will not need all six every time. A quick question may
                    need only a task. Add parts when the result matters or
                    when the first answer misses.
                `,
                ask: 'Which part do you leave out most often?',
                watch: `
                    People treating this as a formula to memorize. It is a
                    checklist for finding what is missing.
                `,
            },
        },
        {
            layout: 'compare',
            title: 'Weak and strong versions of one request',
            minutes: 2,
            panels: [
                {
                    label: 'Weak',
                    text: '“Write an email about the new expense system.”',
                },
                {
                    label: 'Strong',
                    isStrong: true,
                    text: [
                        `“Draft an email asking managers to submit March
                        expenses in the new system by April 9.`,
                        `There are 40 managers, and most have not logged in
                        yet. The old system closes on April 2.`,
                        `Use only these facts. Keep it under 120 words, with
                        the deadline first and three numbered steps.`,
                        `A manager should know what to do after one reading.
                        List anything I left out.”`,
                    ],
                },
            ],
            notes: {
                say: `
                    Read the weak version first and pause. Let the room say
                    what is missing before you turn to the strong one.
                `,
                ask: 'What would the assistant have to invent for the first?',
                watch: `
                    Someone may say the strong prompt took longer than writing
                    the email. For one short email, they may be right. It pays
                    off when the task repeats or the stakes are higher.
                `,
            },
        },
        {
            layout: 'table',
            title: 'Find the six parts in the strong version',
            minutes: 1.5,
            headers: ['Part', 'Where it appears'],
            rows: [
                ['Task', 'Draft an email asking managers to submit expenses'],
                ['Context', '40 managers, few logins, old system closing'],
                ['Constraints', 'Use only these facts, under 120 words'],
                ['Format', 'Deadline first, then three numbered steps'],
                ['Audience', 'Managers who have not used the system'],
                ['Success criteria', 'Clear what to do after one reading'],
            ],
            notes: {
                say: `
                    Point out the request to list anything left out. It
                    invites the assistant to show gaps. It will not catch
                    every gap, so you still read the draft yourself.
                `,
            },
        },
        {
            layout: 'steps',
            title: 'Improve the answer one change at a time',
            minutes: 1.5,
            steps: [
                ['Name it', `
                    Say what is wrong. “The second paragraph is too formal.”
                `],
                ['Change one thing', `
                    “Rewrite only that paragraph in plain language.”
                `],
                ['Compare', `
                    Keep the better version. Ask why it changed if unsure.
                `],
                ['Restart', `
                    After three tries, start a new chat with a better prompt.
                `],
            ],
            footnote: `
                “Make it better” gives the assistant nothing to act on.
            `,
            notes: {
                say: `
                    Changing one thing at a time shows you what worked.
                    Starting over is often faster than correcting a long chat,
                    because earlier mistakes stay in the conversation.
                `,
                ask: 'How do you usually respond to a weak first answer?',
            },
        },
    ],
    exercise: {
        title: 'rewrite three weak prompts',
        minutes: 5.5,
        steps: [
            'Read the three weak prompts in Part C.',
            'Rewrite each one. Invent any details you need.',
            'Trade with a partner. Ask, “What would you still have to guess?”',
            'Add the answer to that question to your prompt.',
        ],
        handout: { file: 'practice-materials', label: 'Practice, Part C' },
        success: 'Your partner has nothing left to guess.',
        notes: {
            say: `
                Take three minutes to write and two and a half to trade. If
                time is short, do one prompt well.
            `,
            ask: 'What did your partner have to ask you?',
            watch: `
                Prompt 2, “Summarize this.” The missing part is usually the
                reader and the decision they need to make. Sample rewrites are
                in the answer key.
            `,
        },
    },
    mistakes: {
        minutes: 1,
        rows: [
            ['“Make it better”', 'Name the part and the change you want'],
            ['Asking for five things at once',
                'Ask for one, check it, then continue'],
            ['Leaving out the reader', 'Say who it is for and what they know'],
            ['Collecting “magic” prompts',
                'Learn to spot the missing information'],
        ],
        notes: {
            say: `
                Prompts copied from the internet can help as examples. They
                rarely fit until you add your own context.
            `,
        },
    },
    recap: {
        minutes: 0.5,
        points: [
            'Write for a capable colleague who has never met you.',
            'Say how you will judge the result.',
            'Change one thing at a time, then start fresh if needed.',
        ],
        nextStep: 'Rewrite one prompt you already use every week.',
        notes: {
            say: `
                The one-page framework is in the handouts. Suggest keeping it
                near the screen for the first two weeks.
            `,
        },
    },
};
