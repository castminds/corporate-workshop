import { summaryClaims } from '../data/summaryClaims.js';

/** Return a new element with the given class name and text. */
function createElement(tagName, className, text = '') {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
}

/** Return a sentence button that toggles its own highlight. */
function createClaimButton(claim) {
    const button = createElement('button', 'claim');
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    button.append(createElement('span', 'claim-text', claim.text));
    button.addEventListener('click', () => {
        const isMarked = button.getAttribute('aria-pressed') === 'true';
        button.setAttribute('aria-pressed', String(!isMarked));
    });
    return button;
}

/** Return the explanation shown under a sentence after checking. */
function createFeedback(claim, isMarked) {
    const feedback = createElement('p', 'claim-feedback');
    const isCorrect = isMarked !== claim.holdsUp;
    const choice = isMarked ? 'You marked this' : 'You left this unmarked';
    feedback.append(
        createElement('strong', '', `${claim.verdict}. `),
        `${claim.reason} `,
        createElement(
            'span',
            'claim-choice',
            `${choice}${isCorrect ? ', which is right.' : '.'}`,
        ),
    );
    return feedback;
}

/** Count the sentences whose mark agrees with the evidence. */
function countCorrect(buttons) {
    return summaryClaims.filter((claim, i) => {
        const isMarked = buttons[i].getAttribute('aria-pressed') === 'true';
        return isMarked !== claim.holdsUp;
    }).length;
}

/** Build the mark-up exercise inside the given section. */
export function setUpPractice(section) {
    const list = section.querySelector('#claims');
    const checkButton = section.querySelector('#check');
    const resetButton = section.querySelector('#reset');
    const result = section.querySelector('#result');
    const buttons = summaryClaims.map(createClaimButton);

    // Place one button in each list item.
    buttons.forEach(button => {
        const item = document.createElement('li');
        item.append(button);
        list.append(item);
    });

    checkButton.addEventListener('click', () => {
        buttons.forEach((button, i) => {
            const isMarked = button.getAttribute('aria-pressed') === 'true';
            button.disabled = true;
            button.after(createFeedback(summaryClaims[i], isMarked));
        });
        result.textContent = `You judged ${countCorrect(buttons)} of ` +
            `${summaryClaims.length} sentences correctly. The summary also ` +
            'left something out: two of the twelve agents stopped using ' +
            'the tool.';
        checkButton.hidden = true;
        resetButton.hidden = false;
        result.focus();
    });

    resetButton.addEventListener('click', () => {
        list.querySelectorAll('.claim-feedback').forEach(feedback => {
            feedback.remove();
        });
        buttons.forEach(button => {
            button.disabled = false;
            button.setAttribute('aria-pressed', 'false');
        });
        result.textContent = '';
        checkButton.hidden = false;
        resetButton.hidden = true;
        buttons[0].focus();
    });

    section.querySelector('#exercise').hidden = false;
}
