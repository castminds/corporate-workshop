export const meetings = {
    id: 'meetings',
    shortTitle: 'Meetings',
    title: 'Meeting workflows from prep to follow-up',
    goal: {
        minutes: 1,
        objective: `
            Turn meeting notes into action items with owners and dates, and
            review the follow-up before you send it.
        `,
        problem: `
            People leave the same meeting with different ideas of who is doing
            what. The gaps show up a week later.
        `,
        notes: {
            ask: `
                Think of a recent meeting. Could you name every action item
                and its owner right now?
            `,
        },
    },
    slides: [
        {
            layout: 'panels',
            title: 'Every action needs an owner and a date',
            minutes: 1.5,
            before: {
                label: 'What the notes say',
                lines: [
                    '“Someone needs to check the printer.”',
                    '“Marcus will look into parking costs.”',
                ],
            },
            after: {
                label: 'What the action list should say',
                lines: [
                    `<strong>Check the printer.</strong> Owner: not given.
                    Date: not given.`,
                    `<strong>Confirm parking costs.</strong> Owner: Marcus.
                    Date: not given.`,
                ],
            },
            callout: {
                type: 'verify',
                text: `
                    Ask for “not given” when an owner or date is missing. Then
                    ask the team, not the assistant.
                `,
            },
            notes: {
                say: `
                    A tidy table tempts an assistant, and us, to fill every
                    cell. An invented owner is worse than an empty cell.
                `,
                ask: 'What would happen if it assigned the printer to Lena?',
            },
        },
    ],
    exercise: {
        title: 'Turn notes into actions',
        minutes: 3.5,
        steps: [
            'Read the meeting notes in Part G.',
            'Ask for a table: action, owner, date. Allow “not given.”',
            'Compare each row with the notes.',
            'Draft a two-line follow-up that asks for what is missing.',
        ],
        handout: { file: 'practice-materials', label: 'Practice, Part G' },
        success: 'Every gap is visible and nothing was invented.',
        notes: {
            say: `
                On paper, make the table by hand. It takes about the same
                time and shows the same gaps.
            `,
            watch: `
                The notes mention plants with no decision. If plants appear as
                an action item, the summary went beyond the notes.
            `,
        },
    },
    nextStep: 'Send one follow-up with owners, dates, and open gaps.',
    appendix: [
        {
            layout: 'points',
            title: 'Review the follow-up before it leaves your hands',
            minutes: 3,
            items: [
                ['Recipients', 'Should everyone on this list see all of it?'],
                ['Commitments', 'Did each person agree to what it says?'],
                ['Side comments', 'Is there a remark that was not for notes?'],
                ['Decisions', 'Is an idea written up as if it were decided?'],
                ['Tone', 'Does it sound like you?'],
            ],
            notes: {
                say: `
                    Follow-up emails become the record. If the summary says
                    something was decided, people will act on it.
                `,
                watch: `
                    Questions about recording. Rules differ by place and by
                    company. Send people to the policy or the legal team, and
                    do not answer from memory.
                `,
            },
        },
    ],
    mistakes: {
        minutes: 2,
        rows: [
            ['Recording without asking',
                'Get consent and follow your company’s policy'],
            ['Letting it assign owners', 'Leave gaps visible and ask'],
            ['Sending the summary unread',
                'Check names, dates, and decisions first'],
            ['Sharing the full transcript',
                'Share the decisions and actions people need'],
        ],
        notes: {
            say: `
                Transcripts can contain personal or confidential remarks.
                Treat them as “ask first” material from module 1.
            `,
        },
    },
};
