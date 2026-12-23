import {
    addMinutes,
    describeMinutes,
    listCoreSlides,
} from '../utils/timing.js';

/** Return one bar, as wide as its share of the session. */
function renderBar({ label, title, teaching, practice }) {
    const total = teaching + practice;
    return `
        <div class="time-bar" style="flex-grow: ${total}"
            title="${title}: ${describeMinutes(total)}">
            <div class="time-parts">
                <span class="teaching" style="flex-grow: ${teaching}"></span>
                <span class="practice" style="flex-grow: ${practice}"></span>
            </div>
            <span class="time-label">${label}</span>
        </div>`;
}

/** Return the bar for slides that sit outside the modules. */
function describeOther(title, slides) {
    return { label: '', title, teaching: addMinutes(slides), practice: 0 };
}

/** Show how the session divides its time between teaching and practice. */
export function showTimeChart(figure, modules, { opening, closing }) {
    const moduleBars = modules.map((module, index) => {
        const practice = module.exercise.minutes;
        return {
            label: index + 1,
            title: module.shortTitle,
            teaching: addMinutes(listCoreSlides(module)) - practice,
            practice,
        };
    });
    const bars = [
        describeOther('Opening', opening),
        ...moduleBars,
        describeOther('Recap', closing),
    ];
    const [teachingTotal, practiceTotal] = ['teaching', 'practice'].map(
        part => bars.reduce((total, bar) => total + bar[part], 0)
    );
    figure.innerHTML = `
        <figcaption>
            <span class="key-teaching">
                Teaching, ${describeMinutes(teachingTotal)}
            </span>
            <span class="key-practice">
                Practice, ${describeMinutes(practiceTotal)}
            </span>
        </figcaption>
        <div class="time-bars" aria-hidden="true">
            ${bars.map(renderBar).join('')}
        </div>`;
}
