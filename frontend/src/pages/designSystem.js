import { calloutLabels, renderCallout } from '../components/callout.js';
import {
    diagrams,
    drawBucket,
    renderDiagram,
} from '../components/diagrams.js';
import { renderMessage } from '../components/messageMock.js';
import {
    renderPromptBlock,
    setUpCopyButtons,
} from '../components/promptBlock.js';
import { setUpThemeToggle } from '../components/themeToggle.js';

const tokens = [
    'bg', 'surface', 'surface-alt', 'text', 'text-muted', 'primary',
    'accent', 'warn', 'danger', 'success', 'border', 'focus',
    'highlight', 'on-highlight', 'pop', 'gold', 'practice-bg', 'hero-bg',
    'on-primary',
    'divider-bg', 'divider-text', 'divider-muted', 'divider-accent',
    'divider-focus', 'accent-tint', 'warn-tint', 'danger-tint',
    'success-tint', 'highlight-tint',
];

const typeStyles = [
    ['type-divider', 'Section divider, 4rem Inter 600'],
    ['type-title', 'Slide title, Inter 600'],
    ['type-subhead', 'Subhead, 1.75rem Inter 600'],
    ['type-body', 'Body text, at least 1.5rem Inter 400'],
    ['type-prompt', 'Prompt text, Inter 400'],
    ['type-caption', 'Caption, 1.125rem, the smallest size on a slide'],
];

const calloutText = {
    concept: 'One idea that explains the rest of the slide.',
    example: 'An invented case that shows the idea in use.',
    exercise: 'Something people do, with a time limit.',
    verify: 'Something to check before using the output.',
    caution: 'Something that can go wrong, and how to avoid it.',
    never: 'Information that stays out of the tool.',
    tip: 'A small habit that helps.',
};

function renderSwatch(token) {
    return `
        <div class="swatch">
            <span class="swatch-color" style="background: var(--${token})">
            </span>
            <code>--${token}</code>
        </div>`;
}

/** Wrap one group of samples with its heading. */
function renderSample(title, className, content) {
    return `
        <div class="sample">
            <h3>${title}</h3>
            <div class="${className}">${content}</div>
        </div>`;
}

/** Render every sample in one theme. */
function renderTheme(theme, title) {
    const typeSamples = typeStyles.map(([className, text]) => `
        <p class="${className}">${text}</p>`);
    const callouts = Object.keys(calloutLabels).map(type => renderCallout({
        type,
        text: calloutText[type],
    }));
    const message = renderMessage({
        from: 'Alex Rivera (alex@example.com)',
        subject: 'Project Cedar: Thursday review',
        received: 'Monday, March 1',
        body: 'Can we move the review to 3:00 p.m.?',
    });
    return `
        <section class="section theme-sample" id="${theme}"
            data-theme="${theme}">
            <h2>${title}</h2>
            ${renderSample('Colors', 'swatches',
                tokens.map(renderSwatch).join(''))}
            ${renderSample('Type', 'type-samples', typeSamples.join(''))}
            ${renderSample('Callouts', 'callout-samples', callouts.join(''))}
            ${renderSample('Prompt comparison', 'compare',
                renderPromptBlock({
                    label: 'Weak', icon: 'weak', lines: ['Summarize this.'],
                }) + renderPromptBlock({
                    label: 'Strong', icon: 'strong', lines: [
                        'Summarize this report for a director in five lines.',
                        'Quote the sentence behind each point.',
                    ],
                }))}
            ${renderSample('Message example', '', message)}
            ${renderSample('Controls and focus ring', 'controls-sample', `
                <a class="button" href="deck.html">Button</a>
                <a class="button button-secondary" href="deck.html">
                    Secondary button</a>
                <a href="deck.html">Text link</a>
                <a class="button focus-sample" href="deck.html">
                    Button with focus ring</a>`)}
            ${renderSample('Illustrations', '',
                Object.keys(diagrams).map(renderDiagram).join('') +
                drawBucket())}
        </section>`;
}

document.querySelector('#samples').innerHTML =
    renderTheme('light', 'Light theme') + renderTheme('dark', 'Dark theme');
setUpThemeToggle(document.querySelector('.site-header .theme-toggle'));
setUpCopyButtons();
