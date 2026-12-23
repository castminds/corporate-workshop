export const cover = {
    title: 'AI Assistants at Work',
    subtitle: `
        A practical workshop on using AI tools well, working more
        efficiently, and living more intentionally.
    `,
    author: 'Carli Cast, CAST Minds',
    minutes: 1,
    notes: {
        say: `
            Welcome people as they arrive. Tell them no technical background
            is needed, and that they will practice on made-up emails and
            notes, so nobody has to open their own inbox.
        `,
        ask: `
            On a scale of 1 to 5, how confident are you that you could spot a
            mistake in an AI answer? Record the spread without names. You will
            ask again at the end.
        `,
        watch: `
            People who look worried or skeptical. Both are reasonable
            positions. The facilitator guide has language for each.
        `,
    },
};

export const habits = {
    layout: 'steps',
    label: 'Opening',
    title: 'Four habits run through every module',
    minutes: 2,
    steps: [
        ['Protect', 'Decide what stays out before you type.'],
        ['Brief', 'Give the assistant what a new colleague would need.'],
        ['Check', 'Verify the claims that matter before you use them.'],
        ['Own', 'Stay responsible for anything you send or save.'],
    ],
    callout: {
        type: 'exercise',
        text: `
            Slides with this label are practice. Work alone or in pairs, on
            paper or in your approved tool. Speaking up is optional.
        `,
    },
    notes: {
        say: `
            These four words are the short version of the workshop. Name the
            finish time and any break now, so nobody has to keep track, and
            point out where the printed handouts are.
        `,
        ask: 'Which of the four do you already do well?',
        watch: `
            Anyone without access to an approved tool. Pair them with someone
            who has it, or give them the paper version.
        `,
    },
};

export const recap = {
    layout: 'steps',
    label: 'Recap',
    title: 'Pick one step for this week',
    minutes: 5,
    steps: [
        ['Protect', 'Find your company’s AI policy and save the link.'],
        ['Brief', 'Rewrite one prompt you already use.'],
        ['Check', 'Use the checklist on one real draft.'],
        ['Own', 'Do your first task once before Friday.'],
    ],
    callout: {
        type: 'tip',
        text: `
            Before you leave, rate your confidence again and take the short
            knowledge check.
        `,
    },
    notes: {
        say: `
            One step is enough. A small plan that happens is worth more than an
            ambitious one that does not. The knowledge check measures the
            workshop, not the person, so say who will see the results. This is
            the last core slide. The appendix follows it.
        `,
        ask: 'Which one are you starting with, and when?',
        watch: `
            Confidence that goes down a little. It can mean people now know
            what to check.
        `,
    },
};

export const appendix = {
    title: 'Appendix',
    text: `
        For each module: one deeper slide and the most common mistakes. Use
        them for questions, follow-up sessions, or the half-day version.
    `,
    minutes: 0,
    notes: {
        say: `
            Stop before this slide in a 90-minute session. To jump here during
            a module, use the appendix link on its exercise slide.
        `,
    },
};
