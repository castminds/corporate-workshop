export const verification = {
    id: 'verification',
    shortTitle: 'Verifying output',
    title: 'Verify the output before you use it',
    goal: {
        minutes: 1,
        objective: `
            Check an AI draft against its source and decide whether to use it,
            fix it, or hand it to someone with more expertise.
        `,
        problem: `
            Errors in a polished draft are hard to see. They often sit beside
            correct details, and the person who sends the draft is the one
            who answers for it.
        `,
        notes: {
            ask: `
                Has anyone found an error in a document after it was sent?
                What would have caught it earlier?
            `,
        },
    },
    slides: [
        {
            layout: 'diagram',
            title: 'Check the claims, then the fit',
            minutes: 2,
            diagram: 'verificationLoop',
            isStepped: true,
            items: [
                ['Facts', 'Does the source actually say this?'],
                ['Numbers', 'Can I recalculate it?'],
                ['Names, dates', 'Right person, day, and time zone?'],
                ['Sources', 'Did I open it and find the claim?'],
                ['Tone, policy', 'Can I say this, here, to this reader?'],
            ],
            callout: {
                type: 'verify',
                text: `
                    “Are you sure?” is not a check. Go back to the original.
                `,
            },
            notes: {
                say: `
                    Mark every name, number, date, and source first, then
                    match each one to the original. The first four checks have
                    a right answer. Tone and policy are judgments, and they
                    belong to you.
                `,
                ask: 'Which check would you be tempted to skip?',
                watch: `
                    People who plan to ask the assistant whether it is right.
                    That can surface a problem, but it is not a source.
                `,
            },
        },
    ],
    exercise: {
        title: 'Find four planted errors',
        minutes: 7,
        steps: [
            'Read the project notes and the AI-style draft in Part D.',
            'Mark every name, number, date, and source in the draft.',
            'Match each one to the notes. Four of them are wrong.',
            'Write one sentence the draft should have included.',
        ],
        handout: { file: 'practice-materials', label: 'Practice, Part D' },
        success: 'You can point to the line that proves each error.',
        notes: {
            say: `
                Work alone for four minutes, compare for two, then take one
                minute as a group. Tell people there are exactly four planted
                errors, and that some details are correct.
            `,
            watch: `
                People who mark correct details as wrong. Ask them to show the
                line in the notes. Doubting everything is not the same as
                checking.
            `,
        },
    },
    nextStep: 'Use the checklist on one real draft before you send it.',
    appendix: [
        {
            layout: 'table',
            title: 'Some decisions need a person',
            minutes: 3,
            headers: ['When the output', 'A person must'],
            rows: [
                ['Affects someone’s job, pay, or health',
                    'Make the decision and be able to explain it'],
                ['Makes a promise to a customer',
                    'Confirm that the company can keep it'],
                ['Gives legal, medical, or financial advice',
                    'Send it to a qualified professional'],
                ['Cannot be checked by you',
                    'Find someone who can check it'],
                ['Will be public or permanent',
                    'Review the final version, not an early draft'],
            ],
            notes: {
                say: `
                    “A person reviewed it” only means something if the person
                    had the time, the knowledge, and the authority to say no.
                `,
                ask: 'Who in your team would you go to for each of these?',
            },
        },
    ],
    mistakes: {
        minutes: 2,
        rows: [
            ['Checking only the parts that look odd',
                'Check every name, number, date, and source'],
            ['Asking the assistant, “Are you sure?”',
                'Go back to the original document'],
            ['Accepting a link without opening it',
                'Open it and find the sentence'],
            ['Reviewing after it has been sent',
                'Put the check before the send button'],
        ],
        notes: {
            say: `
                Asking “are you sure?” can make an assistant change a correct
                answer. The original document does not change its mind.
            `,
        },
    },
};
