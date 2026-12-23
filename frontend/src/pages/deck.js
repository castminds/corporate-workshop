import Reveal from '../../vendor/reveal/reveal.mjs';
import RevealNotes from '../../vendor/reveal/notes.mjs';
import {
    renderCover,
    renderModule,
    renderStandaloneSlides,
} from '../components/deckSections.js';
import { closing, cover, opening } from '../data/frame.js';
import { modules } from '../data/modules.js';

const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

document.querySelector('.slides').innerHTML = [
    renderCover(cover),
    renderStandaloneSlides(opening),
    ...modules.map(renderModule),
    renderStandaloneSlides(closing),
].join('');

const deck = new Reveal({
    width: 1280,
    height: 720,
    margin: 0,
    center: false,
    hash: true,
    // The arrow keys visit every slide, so no slide is skipped by accident.
    navigationMode: 'linear',
    transition: prefersReducedMotion ? 'none' : 'fade',
    transitionSpeed: 'fast',
    pdfSeparateFragments: false,
    pdfMaxPagesPerSlide: 1,
    plugins: [RevealNotes],
});
deck.initialize();
