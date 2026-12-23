import Reveal from '../../vendor/reveal/reveal.mjs';
import RevealNotes from '../../vendor/reveal/notes.mjs';
import {
    renderAppendix,
    renderCover,
    renderModule,
    renderStandaloneSlide,
} from '../components/deckSections.js';
import { setUpCopyButtons } from '../components/promptBlock.js';
import { setUpThemeToggle } from '../components/themeToggle.js';
import { appendix, cover, habits, recap } from '../data/frame.js';
import { modules } from '../data/modules.js';

const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

document.querySelector('.slides').innerHTML = [
    renderCover(cover),
    renderStandaloneSlide(habits),
    ...modules.map(renderModule),
    renderStandaloneSlide(recap),
    renderAppendix(appendix, modules),
].join('');

// Number the slides in reading order. The cover counts but shows no number.
document.querySelectorAll('.slide-body').forEach((slide, index) => {
    const number = slide.querySelector('.page-number');
    if (number) {
        number.textContent = index + 1;
    }
});

const deck = new Reveal({
    width: 1280,
    height: 720,
    margin: 0,
    center: false,
    hash: true,
    // The arrow keys visit every slide, so no slide is skipped by accident.
    navigationMode: 'linear',
    transition: prefersReducedMotion ? 'none' : 'fade',
    // Without motion, every step of a slide shows at once.
    fragments: !prefersReducedMotion,
    controlsTutorial: false,
    pdfSeparateFragments: false,
    pdfMaxPagesPerSlide: 1,
    plugins: [RevealNotes],
});
deck.initialize();

setUpCopyButtons();
const switchTheme = setUpThemeToggle(
    document.querySelector('button.theme-toggle')
);
deck.addKeyBinding(
    { keyCode: 84, key: 'T', description: 'Switch theme' },
    switchTheme,
);
