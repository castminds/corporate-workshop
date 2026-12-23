import { renderIcon } from './icons.js';

/** Match each callout type to the label people read. */
export const calloutLabels = {
    concept: 'Concept',
    example: 'Example',
    exercise: 'Exercise',
    verify: 'Verify',
    caution: 'Caution',
    never: 'Never enter',
    tip: 'Tip',
};

/** Render a callout with its icon, label, and tinted surface. */
export function renderCallout({ type, text }) {
    return `
        <div class="callout callout-${type}">
            <p class="callout-label">
                ${renderIcon(type)} ${calloutLabels[type]}
            </p>
            <p>${text}</p>
        </div>`;
}
