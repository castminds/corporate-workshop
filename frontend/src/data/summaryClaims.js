// Each claim is one sentence of the practice summary. The same sentences
// appear on slides 10 and 11 of the deck, so change both together.
export const summaryClaims = [
    {
        text: 'Twelve support agents tested the drafting assistant for ' +
            'four weeks.',
        holdsUp: true,
        verdict: 'Supported',
        reason: 'The notes say this directly.',
    },
    {
        text: 'Median reply time fell by 20 percent.',
        holdsUp: true,
        verdict: 'Supported',
        reason: 'The figure is not in the notes, but it follows from them. ' +
            'Going from 10 minutes to 8 is a 20 percent drop.',
    },
    {
        text: 'Customers were more satisfied with the faster replies.',
        holdsUp: false,
        verdict: 'Contradicted',
        reason: 'Satisfaction was 4.3 before the pilot and 4.3 after it.',
    },
    {
        text: 'Accuracy held steady throughout the pilot.',
        holdsUp: false,
        verdict: 'No evidence',
        reason: 'The team did not track errors, so nobody knows. This kind ' +
            'of claim is easy to miss because nothing contradicts it.',
    },
    {
        text: 'The company should now give the assistant to every support ' +
            'team.',
        holdsUp: false,
        verdict: 'Overreach',
        reason: 'It may be a good idea. One small pilot with no error data ' +
            'does not establish it.',
    },
];
