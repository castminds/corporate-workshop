import { setUpCopyButtons } from '../components/promptBlock.js';

setUpCopyButtons();
document.querySelector('.print-button')
    .addEventListener('click', () => window.print());
