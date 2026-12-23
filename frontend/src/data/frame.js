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

export const opening = [
    {
        layout: 'steps',
        title: 'Four habits run through every module',
        minutes: 2,
        steps: [
            ['Protect', 'Decide what stays out before you type.'],
            ['Brief', 'Give the assistant what a new colleague would need.'],
            ['Check', 'Verify the claims that matter before you use them.'],
            ['Own', 'Stay responsible for anything you send or save.'],
        ],
        notes: {
            say: `
                These four words are the short version of the whole workshop.
                If someone forgets everything else, these are the part to
                keep.
            `,
            ask: 'Which of the four do you already do well?',
        },
    },
    {
        layout: 'points',
        title: 'How this session works',
        minutes: 2,
        items: [
            ['Yellow slides', 'You do something. The time is on the slide.'],
            ['Practice materials', `
                Every email, name, and number is invented for training.
            `],
            ['Sharing', 'Work alone or in pairs. Speaking up is optional.'],
            ['Your tool', `
                Use the assistant your company approves. If you have none, the
                exercises also work on paper.
            `],
            ['Questions', 'Interrupt at any time, or write them down.'],
        ],
        notes: {
            say: `
                Name the breaks and the finish time now, so nobody has to keep
                track. Point out where the printed handouts are.
            `,
            watch: `
                Anyone without access to an approved tool. Pair them with
                someone who has it, or give them the paper version.
            `,
        },
    },
];

export const closing = [
    {
        layout: 'steps',
        title: 'Start with one task, not nine modules',
        minutes: 2,
        steps: [
            ['Today', 'Put your first task and its check on your calendar.'],
            ['This week', 'Do the task twice. Note what you had to fix.'],
            ['In 30 days', `
                Compare with where you started. Keep, change, or drop it.
            `],
        ],
        notes: {
            say: `
                A smaller plan that happens is worth more than an ambitious
                one that does not. Dropping a task that did not help is a good
                result, because you tested it.
            `,
            ask: 'What is the one task you are starting with?',
        },
    },
    {
        layout: 'points',
        title: 'Before you leave',
        minutes: 2,
        items: [
            ['Confidence', 'Rate yourself from 1 to 5 again.'],
            ['Knowledge check', 'Ten questions. Answers come with reasons.'],
            ['Handouts', 'Take the habit plan and the prompt library.'],
            ['Follow-up', 'Expect a short survey in 30 days.'],
        ],
        notes: {
            say: `
                Explain that the knowledge check measures the workshop, not
                the person. Say who will see the results.
            `,
            watch: `
                Confidence going down a little can be a good sign. It often
                means people now know what to check.
            `,
        },
    },
];
