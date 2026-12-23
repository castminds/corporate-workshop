import { slideLayouts } from './slideLayouts.js';
import {
    describeMinutes,
    getModuleMinutes,
} from '../utils/timing.js';

const noteLabels = { say: 'Say', ask: 'Ask', watch: 'Watch for' };

/** Render speaker notes with the time first, so pacing is easy to find. */
function renderNotes({ minutes, notes }) {
    const parts = Object.entries(noteLabels)
        .filter(([key]) => notes[key])
        .map(([key, label]) => `
            <p><strong>${label}:</strong> ${notes[key]}</p>`);
    return `
        <aside class="notes">
            <p><strong>Time:</strong> ${describeMinutes(minutes)}</p>
            ${parts.join('')}
        </aside>`;
}

/** Wrap slide content in a section that Reveal.js can display. */
function renderSection(slide, { kind, label = '', id = '' }, content) {
    return `
        <section
            class="slide-${kind}"
            ${id ? `id="${id}"` : ''}
            data-timing="${slide.minutes * 60}">
            <div class="slide-body">
                ${label ? `<p class="module-label">${label}</p>` : ''}
                ${content}
            </div>
            ${renderNotes(slide)}
        </section>`;
}

function renderLesson(slide, label) {
    return renderSection(slide, { kind: 'lesson', label }, `
        <h2>${slide.title}</h2>
        ${slideLayouts[slide.layout](slide)}`);
}

function renderOpener(module, number) {
    const minutes = describeMinutes(getModuleMinutes(module));
    const { opener, id, title } = module;
    return renderSection(opener, { kind: 'opener', id }, `
        <p class="module-number">Module ${number}</p>
        <h2>${title}</h2>
        <p class="lead">${minutes}</p>`);
}

function renderGoal({ goal }, label) {
    return renderSection(goal, { kind: 'goal', label }, `
        <h2>${goal.objective}</h2>
        <h3>The problem this solves</h3>
        <p class="lead">${goal.problem}</p>`);
}

function renderExercise({ exercise }, label) {
    const steps = exercise.steps.map(step => `<li>${step}</li>`).join('');
    const minutes = describeMinutes(exercise.minutes);
    return renderSection(exercise, { kind: 'exercise', label }, `
        <h2>Exercise: ${exercise.title}</h2>
        <div class="exercise-body">
            <ol>${steps}</ol>
            <dl>
                <div><dt>Time</dt><dd>${minutes}</dd></div>
                <div><dt>Handout</dt><dd>
                    <a href="handouts/${exercise.handout.file}.html"
                        >${exercise.handout.label}</a>
                </dd></div>
                <div><dt>Done when</dt><dd>${exercise.success}</dd></div>
            </dl>
        </div>`);
}

function renderMistakes({ mistakes }, label) {
    return renderSection(mistakes, { kind: 'mistakes', label }, `
        <h2>Common mistakes</h2>
        ${slideLayouts.table({
            headers: ['Instead of', 'Try'],
            rows: mistakes.rows,
        })}`);
}

function renderRecap({ recap }, label) {
    const points = recap.points.map(point => `<li>${point}</li>`).join('');
    return renderSection(recap, { kind: 'recap', label }, `
        <h2>Take this with you</h2>
        <ul>${points}</ul>
        <p class="next-step"><strong>This week:</strong> ${recap.nextStep}</p>`);
}

/** Render one module as a vertical stack of slides. */
export function renderModule(module, index) {
    const number = index + 1;
    const label = `${number}. ${module.shortTitle}`;
    return `
        <section>
            ${renderOpener(module, number)}
            ${renderGoal(module, label)}
            ${module.slides.map(slide => renderLesson(slide, label)).join('')}
            ${renderExercise(module, label)}
            ${(module.debrief ?? [])
                .map(slide => renderLesson(slide, label)).join('')}
            ${renderMistakes(module, label)}
            ${renderRecap(module, label)}
        </section>`;
}

/** Render the deck title. It holds the only h1 in the document. */
export function renderCover(cover) {
    return renderSection(cover, { kind: 'cover', id: 'start' }, `
        <h1>${cover.title}</h1>
        <p class="lead">${cover.subtitle}</p>
        <p class="author">${cover.author}</p>`);
}

/** Render slides that sit outside the modules. */
export function renderStandaloneSlides(slides) {
    return slides.map(slide => renderLesson(slide, '')).join('');
}
