import { renderIcon } from './icons.js';

/** Render an invented message. It does not copy any real email product. */
export function renderMessage({ from, subject, received, body }) {
    return `
        <article class="mock">
            <p class="mock-label">${renderIcon('example')} Synthetic example</p>
            <dl>
                <div><dt>From</dt><dd>${from}</dd></div>
                <div><dt>Subject</dt><dd>${subject}</dd></div>
                <div><dt>Received</dt><dd>${received}</dd></div>
            </dl>
            <p>${body}</p>
        </article>`;
}
