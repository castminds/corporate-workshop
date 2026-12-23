export const personalization = {
    id: 'personalization',
    shortTitle: 'Personalization',
    title: 'Set up an assistant that fits your work',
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
            minutes: 1,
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
            layout: 'prompt',
            title: 'Let the assistant draft your instructions',
            minutes: 1.5,
            label: 'Setup interview',
            prompt: [
                'Help me write standing instructions for my AI assistant.',
                `Interview me first. Ask one question at a time, up to eight,
                about my role, readers, tone, formats, and the corrections I
                repeat. Do not ask for anything confidential.`,
                `Then write rules I can paste into my settings, in under 200
                words. Make each rule specific enough to check.`,
                `Say when to ask me a question and what to do if a fact is
                missing.`,
                'Test the rules on one task. Tell me which to cut.',
            ],
            aside: [
                ['Interview first', 'Questions bring out what you forget.'],
                ['Rules you can check', `
                    “Under 100 words” is clearer than “be concise.”
                `],
                ['Test, then trim', 'Cut rules that change nothing.'],
                ['Full version', `
                    In the <a href="handouts/role-profile-template.html">role
                    profile handout</a>
                `],
            ],
            notes: {
                say: `
                    The assistant asks, you answer, and it writes the draft.
                    You still decide what stays. Save the result where your
                    approved tool keeps its instructions, then open a new chat
                    to test it. Length limits differ by tool, so shorter is
                    safer.
                `,
                ask: 'Which correction do you make most often?',
                watch: `
                    People sharing client names or personal details during the
                    interview. Describe the job, not the people in it.
                `,
            },
        },
    ],
    exercise: {
        title: 'Write your role profile',
        minutes: 5,
        steps: [
            'Fill in the template for your job, or use the setup prompt.',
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
                week. The template has a sample update written without a
                profile, so anyone without a tool can mark what theirs would
                change.
            `,
            ask: 'What did your profile change that you did not expect?',
            watch: `
                Long profiles. If someone has filled a page, ask which three
                lines matter most.
            `,
        },
    },
    nextStep: 'Use your profile for three tasks, then edit one line.',
    appendix: [
        {
            layout: 'points',
            title: 'Memory is useful, so review what it keeps',
            minutes: 3,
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
    mistakes: {
        minutes: 2,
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
};
