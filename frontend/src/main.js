import { setUpPractice } from './components/practice.js';
import { setUpSlideStrip } from './components/slideStrip.js';

setUpPractice(document.querySelector('#practice'));
setUpSlideStrip(
    document.querySelector('#slides'),
    document.querySelector('#previous-slide'),
    document.querySelector('#next-slide'),
);
