export const verification = {
    id: 'verification',
    shortTitle: 'Verifying output',
    title: 'Verify the output before you use it',
    opener: {
        minutes: 0.5,
        notes: {
            say: `
                This is the skill that makes the others safe. It is also the
                one people skip when they are busy.
            `,
        },
    },
    goal: {
        minutes: 0.5,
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
            layout: 'table',
            title: 'Seven things to check',
            minutes: 1.5,
            headers: ['Check', 'Ask yourself'],
            rows: [
                ['Facts', 'Does the source actually say this?'],
                ['Numbers', 'Can I recalculate it from the original figures?'],
                ['Names', 'Is this the right person, with the right role?'],
                ['Dates', 'Do the day, date, and time zone agree?'],
                ['Sources', 'Did I open it, and does it support the claim?'],
                ['Tone', 'Would I say this to this reader?'],
                ['Policy fit', 'Am I allowed to share this, in this way?'],
            ],
            notes: {
                say: `
                    The first five can be checked against something. The last
                    two are judgments, and they belong to you.
                `,
                ask: 'Which check would you be tempted to skip?',
                watch: `
                    People who plan to ask the assistant whether it is right.
                    That can surface a problem, but it is not a source.
                `,
            },
        },
        {
            layout: 'steps',
            title: 'Read the draft with the source beside it',
            minutes: 1.5,
            steps: [
                ['Mark', `
                    Underline every name, number, date, and source.
                `],
                ['Match', `
                    Find each one in the original. No match means it is
                    unsupported.
                `],
                ['Look for gaps', `
                    Ask what the source says that the draft leaves out.
                `],
                ['Decide', 'Use it, fix it, or hand it to someone else.'],
            ],
            footnote: `
                Short on time? Check the claims that would cause the most harm
                if they were wrong.
            `,
            notes: {
                say: `
                    Reading a draft from top to bottom makes it feel true.
                    Marking the claims first breaks that effect, because you
                    are looking up items and not following a story.
                `,
            },
        },
        {
            layout: 'table',
            title: 'Some decisions need a person',
            minutes: 1.5,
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
    exercise: {
        title: 'find four planted errors',
        minutes: 4.5,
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
                Work alone for three minutes, then compare for a minute and a
                half. Tell people there are exactly four planted errors, and
                that some details are correct.
            `,
            watch: `
                People who mark correct details as wrong. Ask them to show the
                line in the notes. Doubting everything is not the same as
                checking.
            `,
        },
    },
    debrief: [
        {
            layout: 'table',
            title: 'The four planted errors',
            minutes: 1,
            headers: ['Type', 'The draft said', 'The notes say'],
            rows: [
                ['Number', '85% approved within two days',
                    '36 of 48, which is 75%'],
                ['Name', 'Marcus ran the pilot',
                    'Priya ran it. Marcus approves the budget'],
                ['Source', 'A “2026 Supply Process Study”',
                    'No study is mentioned'],
                ['Date', 'Recommendation by March 21', 'March 12'],
            ],
            footnote: `
                Also missing: feedback was mixed, and the form was hard to use
                on a phone.
            `,
            notes: {
                say: `
                    Two of these look like small slips, and one is a source
                    that does not exist. The missing feedback is not one of
                    the four errors, but it changes the story the most.
                `,
                ask: 'Which one would have caused the most trouble?',
            },
        },
    ],
    mistakes: {
        minutes: 0.5,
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
    recap: {
        minutes: 0.5,
        points: [
            'Mark the claims first, then match them to the source.',
            'Look for what is missing, not only what is wrong.',
            'The person who sends it is responsible for it.',
        ],
        nextStep: 'Use the checklist on one real draft before you send it.',
        notes: {
            say: 'The one-page checklist is in the handouts.',
        },
    },
};
