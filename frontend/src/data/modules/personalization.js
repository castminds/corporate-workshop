export const personalization = {
    id: 'personalization',
    shortTitle: 'Personalization',
    title: 'Set up an assistant that fits your work',
    opener: {
        minutes: 0.5,
        notes: {
            say: `
                A few minutes of setup saves the same explanation from being
                typed every day.
            `,
        },
    },
    goal: {
        minutes: 0.5,
        objective: `
            Write a role profile that tells an assistant who you are, who you
            write for, and what to avoid.
        `,
        problem: `
            Without context, an assistant writes for nobody in particular.
            People then spend their time removing generic phrases and
            repeating the same corrections.
        `,
        notes: {
            say: `
                Ask who has corrected the same thing more than twice. That
                correction belongs in a profile.
            `,
        },
    },
    slides: [
        {
            layout: 'points',
            title: 'A role profile has five parts',
            minutes: 1.5,
            items: [
                ['Role', 'What you do and what you are responsible for'],
                ['Audience', 'Who reads your work and what they care about'],
                ['Tone', 'Three words, plus one phrase you would never use'],
                ['Formats', 'The shapes you use most: email, table, summary'],
                ['Standing limits', `
                    Rules that always apply, such as “never invent a date”
                `],
            ],
            notes: {
                say: `
                    Describe the job, not the person. The assistant needs to
                    know what good work looks like in your role. It does not
                    need private details about you.
                `,
                ask: 'Which part would change your results the most?',
                watch: `
                    Tone described as “professional.” It is too broad to help.
                    Ask for a phrase the person dislikes instead.
                `,
            },
        },
        {
            layout: 'compare',
            title: 'The same request, before and after a profile',
            minutes: 1.5,
            lead: 'Request: “Write an update about the office move.”',
            panels: [
                {
                    label: 'Without a profile',
                    text: `
                        “We are excited to share that our office move is
                        progressing smoothly! Stay tuned for more details.”
                    `,
                },
                {
                    label: 'With a profile',
                    isStrong: true,
                    text: [
                        '“Movers arrive Friday at 8:00 a.m.',
                        `Please clear your desk by Thursday at 4:00 p.m. and
                        label each box with your name and new desk number.`,
                        'Not yet confirmed: parking.”',
                    ],
                },
            ],
            footnote: `
                Both samples were written for this workshop. The profile asked
                for action first, no hype, and a list of open questions.
            `,
            notes: {
                say: `
                    The facts were available both times. The profile changed
                    what the assistant put first and how it handled the
                    missing parking information.
                `,
                ask: 'Which version would your team act on?',
            },
        },
        {
            layout: 'prompt',
            title: 'Fill in this template',
            minutes: 1,
            prompt: [
                'I work as a [role]. I am responsible for [two or three duties].',
                'I usually write for [audience], who care most about [priority].',
                'Write in a [three words] tone. Avoid [phrase or habit].',
                'Prefer [format]. Keep most answers under [length].',
                `Always [standing rule]. If you are missing a fact, say so
                instead of guessing.`,
            ],
            aside: [
                ['Keep it short', 'Five to eight sentences is plenty.'],
                ['Keep it safe', `
                    Leave out names, client details, and anything on your
                    never-enter list.
                `],
                ['Keep it current', 'Review it every few months.'],
            ],
            notes: {
                say: `
                    The full template is on the handout, with a completed
                    example. The last line is the most useful one, though it
                    reduces guessing and does not end it.
                `,
            },
        },
        {
            layout: 'points',
            title: 'Memory is useful, so review what it keeps',
            minutes: 1,
            items: [
                ['Look', 'Find out what the assistant has saved about you.'],
                ['Correct', 'Remove anything wrong, old, or private.'],
                ['Separate', 'Keep work and personal details apart.'],
                ['Pause', 'Turn memory off for one-time sensitive work.'],
            ],
            tools: [
                ['Microsoft Copilot', 'Custom instructions, memory'],
                ['Google Gemini', 'Instructions, connected apps'],
                ['ChatGPT', 'Custom instructions, memory'],
            ],
            notes: {
                say: `
                    Instructions are what you tell the assistant directly.
                    Memory is what it keeps from past chats. Availability
                    depends on your plan and on your company’s settings.
                `,
                watch: `
                    Setting names change often. Open the approved tool before
                    the session and confirm where these settings are today.
                `,
            },
        },
    ],
    exercise: {
        title: 'write your role profile',
        minutes: 3,
        steps: [
            'Fill in the template for your own job.',
            `Ask for an update about an office move with no profile. Use the
            facts in Part B.`,
            'Add your profile and ask again.',
            'Underline one change that helped and one that did not.',
        ],
        handout: {
            file: 'role-profile-template',
            label: 'Role profile template',
        },
        success: 'You can name what your profile changed.',
        notes: {
            say: `
                A rough profile is enough. People can improve it during the
                week. Anyone without a tool can write the profile and mark
                which lines would change the sample on the earlier slide.
            `,
            ask: 'What did your profile change that you did not expect?',
            watch: `
                Long profiles. If someone has filled a page, ask which three
                lines matter most.
            `,
        },
    },
    mistakes: {
        minutes: 0.5,
        rows: [
            ['Asking for a “professional” tone',
                'Name three words and one phrase to avoid'],
            ['Writing a page of instructions',
                'Keep the few lines that change the result'],
            ['Saving private details to memory',
                'Describe the job, not the people'],
            ['Setting it once and forgetting it',
                'Review it when your role or team changes'],
        ],
        notes: {
            say: 'Ask which of these is most tempting, then move on.',
        },
    },
    recap: {
        minutes: 0.5,
        points: [
            'A profile replaces corrections you keep repeating.',
            'Specific limits help more than broad adjectives.',
            'Check what the assistant remembers about you.',
        ],
        nextStep: 'Use your profile for three tasks, then edit one line.',
        notes: {
            say: `
                Suggest saving the profile in a plain document as well, so it
                can move to another tool.
            `,
        },
    },
};
