// Each claim is one sentence of the summary in the home page exercise. The
// notes it is compared with are in index.html, so change both together.
export const summaryClaims = [
    {
        text: 'Twelve employees tried the tool for four weeks.',
        matchesNotes: true,
        reason: 'The first note says exactly this.',
    },
    {
        text: 'Customers were happier with the faster replies.',
        matchesNotes: false,
        reason: 'The customer rating was 4.3 before and 4.3 after. It did ' +
            'not change.',
    },
    {
        text: 'Replies got two minutes faster.',
        matchesNotes: true,
        reason: 'Replies went from 10 minutes to 8, which is two minutes ' +
            'faster.',
    },
    {
        text: 'The replies were just as accurate as before.',
        matchesNotes: false,
        reason: 'Nobody counted errors, so nobody knows. The AI filled in ' +
            'a gap.',
    },
    {
        text: 'All twelve employees used it until the end.',
        matchesNotes: false,
        reason: 'Two people stopped using it in week two.',
    },
];
