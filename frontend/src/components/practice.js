import { renderIcon } from './icons.js';
import { summaryClaims } from '../data/summaryClaims.js';

/** Return the HTML for one sentence and its two answer buttons. */
function renderClaim({ text }, index) {
    return `
        <li>
            <p id="claim-${index}" class="claim-text">${text}</p>
            <div class="answers" role="group" aria-labelledby="claim-${index}">
                <button type="button" data-answer="match">
                    Matches the notes
                </button>
                <button type="button" data-answer="mistake">Mistake</button>
            </div>
            <p class="claim-feedback" aria-live="polite"></p>
        </li>`;
}

/** Lock one sentence and explain the answer. Return whether it was right. */
function gradeClaim(item, claim, chosenButton) {
    const saidMatch = chosenButton.dataset.answer === 'match';
    const isRight = saidMatch === claim.matchesNotes;
    item.querySelectorAll('button').forEach(button => {
        button.disabled = true;
    });
    chosenButton.classList.add('is-chosen');
    item.classList.add(isRight ? 'is-right' : 'is-wrong');
    item.querySelector('.claim-feedback').innerHTML = `
        ${renderIcon(isRight ? 'strong' : 'weak')}
        <strong>${isRight ? 'Correct.' : 'Not quite.'}</strong>
        ${claim.reason}`;
    return isRight;
}

/** Build the exercise inside the given section. */
export function setUpPractice(section) {
    const list = section.querySelector('#claims');
    const result = section.querySelector('#result');
    const progress = section.querySelector('#progress');
    const resetButton = section.querySelector('#reset');
    let grades = [];

    function showProgress() {
        progress.textContent =
            `${grades.length} of ${summaryClaims.length} answered`;
    }

    function start() {
        grades = [];
        list.innerHTML = summaryClaims.map(renderClaim).join('');
        result.textContent = '';
        resetButton.hidden = true;
        showProgress();
    }

    list.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) {
            return;
        }
        const item = button.closest('li');
        const index = [...list.children].indexOf(item);
        grades.push(gradeClaim(item, summaryClaims[index], button));
        showProgress();

        // Show the score once every sentence has an answer.
        if (grades.length === summaryClaims.length) {
            const score = grades.filter(Boolean).length;
            result.textContent = `You got ${score} of ${grades.length}. ` +
                'A summary can sound right and still be wrong, so compare ' +
                'it with the original.';
            resetButton.hidden = false;
        }
    });

    resetButton.addEventListener('click', () => {
        start();
        list.querySelector('button').focus();
    });

    start();
    section.querySelector('#exercise').hidden = false;
}
