import { renderCallout } from './callout.js';
import { diagrams } from './diagrams.js';
import { renderIcon } from './icons.js';
import { renderLayout } from './slideLayouts.js';
import {
    addMinutes,
    describeMinutes,
    listCoreSlides,
} from '../utils/timing.js';

const noteLabels = { say: 'Say', ask: 'Ask', watch: 'Watch for' };

// Reveal.js uses these to fill the screen around the slide. They match the
// slide backgrounds in deck.css.
const screenColors = {
    cover: 'var(--divider-bg)',
    goal: 'var(--divider-bg)',
    divider: 'var(--divider-bg)',
    exercise: 'var(--practice-bg)',
    mistakes: 'var(--surface-alt)',
};

/** Render speaker notes with the time first, so pacing is easy to find. */
function renderNotes({ minutes, notes, diagram }) {
    const parts = Object.entries(noteLabels)
        .filter(([key]) => notes[key])
        .map(([key, label]) => [label, notes[key]]);
    if (diagram) {
        parts.push(['Diagram', diagrams[diagram].description]);
    }
    const text = parts.map(([label, note]) => `
        <p><strong>${label}:</strong> ${note}</p>`);
    return `
        <aside class="notes">
            <p><strong>Time:</strong> ${describeMinutes(minutes)}</p>
            ${text.join('')}
        </aside>`;
}

function renderFooter(label) {
    return `
        <footer class="slide-footer">
            <p>${label}</p>
            <p>CAST Minds <span class="page-number"></span></p>
        </footer>`;
}

/** Wrap slide content in a section that Reveal.js can display. */
function renderSection(slide, options, content) {
    const { kind, tier = 'core', label = '', id = '' } = options;
    const color = screenColors[kind];
    return `
        <section
            class="slide-${kind}"
            ${id ? `id="${id}"` : ''}
            ${color === screenColors.cover ? 'data-state="on-divider"' : ''}
            data-tier="${tier}"
            data-background-color="${color ?? 'var(--bg)'}"
            data-timing="${slide.minutes * 60}">
            <div class="slide-body">
                <div class="slide-main">${content}</div>
                ${kind === 'cover' ? '' : renderFooter(label)}
            </div>
            ${renderNotes(slide)}
        </section>`;
}

function renderLesson(slide, options) {
    return renderSection(slide, { ...options, kind: 'lesson' }, `
        <h2>${slide.title}</h2>
        ${renderLayout(slide)}`);
}

/** Render the module opener: title, objective, and problem on one slide. */
function renderGoal(module, number, label) {
    const minutes = describeMinutes(addMinutes(listCoreSlides(module)));
    const { goal, id, title } = module;
    return renderSection(goal, { kind: 'goal', id, label }, `
        <p class="eyebrow">Module ${number}, ${minutes}</p>
        <h2>${title}</h2>
        <dl>
            <div><dt>You will be able to</dt><dd>${goal.objective}</dd></div>
            <div><dt>The problem it solves</dt><dd>${goal.problem}</dd></div>
        </dl>`);
}

function renderExercise({ exercise, id }, label) {
    const steps = exercise.steps.map(step => `<li>${step}</li>`).join('');
    const minutes = describeMinutes(exercise.minutes);
    return renderSection(exercise, { kind: 'exercise', label }, `
        <h2>${exercise.title}</h2>
        <div class="exercise-body">
            <div class="callout callout-exercise">
                <p class="callout-label">
                    ${renderIcon('exercise')} Exercise, ${minutes}
                </p>
                <ol>${steps}</ol>
            </div>
            <dl>
                <div><dt>Handout</dt><dd>
                    <a href="handouts/${exercise.handout.file}.html"
                        >${exercise.handout.label}</a>
                </dd></div>
                <div><dt>Done when</dt><dd>${exercise.success}</dd></div>
                <div><dt>Appendix</dt><dd>
                    <a href="#/${id}-more">Common mistakes and more</a>
                </dd></div>
            </dl>
        </div>`);
}

function renderMistakes({ mistakes, nextStep }, options) {
    return renderSection(mistakes, { ...options, kind: 'mistakes' }, `
        <h2>Common mistakes</h2>
        ${renderLayout({
            layout: 'table',
            headers: ['Instead of', 'Try'],
            rows: mistakes.rows,
        })}
        ${renderCallout({ type: 'tip', text: `This week: ${nextStep}` })}`);
}

/** Render the core slides of one module as a vertical stack. */
export function renderModule(module, index) {
    const number = index + 1;
    const label = `${number}. ${module.shortTitle}`;
    return `
        <section>
            ${renderGoal(module, number, label)}
            ${module.slides
                .map(slide => renderLesson(slide, { label })).join('')}
            ${renderExercise(module, label)}
        </section>`;
}

/** Render one module's appendix slides, with a link back to the module. */
function renderModuleAppendix(module, index) {
    const options = {
        tier: 'appendix',
        label: `
            Appendix ${index + 1}. ${module.shortTitle}
            <a href="#/${module.id}">Back to module ${index + 1}</a>`,
    };
    const lessons = module.appendix.map((slide, position) => renderLesson(
        slide,
        { ...options, id: position === 0 ? `${module.id}-more` : '' },
    ));
    return lessons.join('') + renderMistakes(module, options);
}

/** Render the appendix as one vertical stack after the core deck. */
export function renderAppendix(divider, modules) {
    return `
        <section>
            ${renderSection(
                divider,
                { kind: 'divider', tier: 'appendix', id: 'appendix' },
                `<h2>${divider.title}</h2>
                <p class="lead">${divider.text}</p>`,
            )}
            ${modules.map(renderModuleAppendix).join('')}
        </section>`;
}

/** Render the deck title. It holds the only h1 in the document. */
export function renderCover(cover) {
    return renderSection(cover, { kind: 'cover', id: 'start' }, `
        <h1>${cover.title}</h1>
        <p class="lead">${cover.subtitle}</p>`);
}

/** Render a core slide that sits outside the modules. */
export function renderStandaloneSlide(slide) {
    return renderLesson(slide, { label: slide.label });
}
