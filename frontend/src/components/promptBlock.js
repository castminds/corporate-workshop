import { renderIcon } from './icons.js';

const resetDelay = 2000;

/** Render a prompt in monospace type with a button that copies it. */
export function renderPromptBlock({ label, lines, icon, isStepped = false }) {
    const stepClass = isStepped ? ' class="fragment rise"' : '';
    const text = lines.map(line => `<p${stepClass}>${line}</p>`).join('');
    return `
        <div class="prompt-block ${icon ? `is-${icon}` : ''}">
            <div class="prompt-head">
                <h3>${icon ? renderIcon(icon) : ''} ${label}</h3>
                <button class="copy-button" type="button">Copy prompt</button>
            </div>
            <div class="prompt-text">${text}</div>
        </div>`;
}

/** Return the prompt as plain text, one paragraph per line. */
function readPrompt(block) {
    return [...block.querySelectorAll('.prompt-text p')]
        .map(line => line.textContent.replace(/\s+/g, ' ').trim())
        .join('\n');
}

/** Make every copy button on the page work, and announce the result. */
export function setUpCopyButtons() {
    const status = document.createElement('p');
    status.className = 'visually-hidden';
    status.setAttribute('aria-live', 'polite');
    document.body.append(status);

    document.addEventListener('click', async event => {
        const button = event.target.closest('.copy-button');
        if (!button) {
            return;
        }
        const block = button.closest('.prompt-block');
        let message = 'Copied';
        try {
            await navigator.clipboard.writeText(readPrompt(block));
        } catch {
            message = 'Select the text to copy it';
        }
        button.textContent = message;
        status.textContent = message;
        setTimeout(() => {
            button.textContent = 'Copy prompt';
            status.textContent = '';
        }, resetDelay);
    });
}
