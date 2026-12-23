// Each layout turns one slide object from data/modules into HTML. The text
// comes only from those files, so it is inserted without escaping.
import { renderCallout } from './callout.js';
import { drawBucket, renderDiagram } from './diagrams.js';
import { renderIcon } from './icons.js';
import { renderMessage } from './messageMock.js';
import { renderPromptBlock } from './promptBlock.js';

/** Join the HTML for each item in a list. */
function renderEach(items, renderItem) {
    return items.map(renderItem).join('');
}

/** Render a titled row, used for lists of ideas. */
function renderRow([term, detail], isStepped = false) {
    return `
        <div class="row ${isStepped ? 'fragment rise' : ''}">
            <dt>${term}</dt><dd>${detail}</dd>
        </div>`;
}

function renderRows(items, isStepped) {
    return `
        <dl class="rows">
            ${renderEach(items, item => renderRow(item, isStepped))}
        </dl>`;
}

/** Render the sidebar that maps an idea onto three common tools. */
function renderToolBox(tools) {
    const names = renderEach(tools, item => renderRow(item));
    return `
        <div class="callout callout-verify">
            <p class="callout-label">${renderIcon('verify')} Verify</p>
            <h3>In your tool</h3>
            <dl>${names}</dl>
            <p>Verify in your tool, interfaces change.</p>
        </div>`;
}

function renderPoints({ items, tools }) {
    if (!tools) {
        return renderRows(items);
    }
    return `
        <div class="with-aside">
            ${renderRows(items)}
            ${renderToolBox(tools)}
        </div>`;
}

/** Render a diagram, with a list beside it when the slide has one. */
function renderDiagramSlide({ diagram, items, isStepped }) {
    if (!items) {
        return renderDiagram(diagram);
    }
    return `
        <div class="with-diagram">
            ${renderDiagram(diagram)}
            ${renderRows(items, isStepped)}
        </div>`;
}

/** Render two versions of a prompt. The strong one appears in steps. */
function renderPromptCompare({ weak, strong }) {
    return `
        <div class="compare">
            ${renderPromptBlock({
                label: 'Weak', lines: [weak], icon: 'weak',
            })}
            ${renderPromptBlock({
                label: 'Strong', lines: strong, icon: 'strong',
                isStepped: true,
            })}
        </div>`;
}

/** Render two versions of a text that is not a prompt. */
function renderPanels({ before, after }) {
    return `
        <div class="compare">
            <div class="card">
                <h3>${before.label}</h3>
                ${renderEach(before.lines, line => `<p>${line}</p>`)}
            </div>
            <div class="card is-strong">
                <h3>${renderIcon('strong')} ${after.label}</h3>
                ${renderEach(after.lines, line => `<p>${line}</p>`)}
            </div>
        </div>`;
}

function renderTable({ headers, rows }) {
    return `
        <table>
            <thead><tr>${renderEach(headers, header => `
                <th scope="col">${header}</th>`)}</tr></thead>
            <tbody>${renderEach(rows, ([first, ...cells]) => `
                <tr>
                    <th scope="row">${first}</th>
                    ${renderEach(cells, cell => `<td>${cell}</td>`)}
                </tr>`)}</tbody>
        </table>`;
}

function renderSteps({ steps }) {
    return `
        <ol class="steps">${renderEach(steps, ([name, detail]) => `
            <li class="card"><h3>${name}</h3><p>${detail}</p></li>`)}
        </ol>`;
}

function renderPromptSlide({ label, prompt, aside }) {
    return `
        <div class="with-notes">
            ${renderPromptBlock({ label, lines: prompt })}
            <dl>${renderEach(aside, item => renderRow(item))}</dl>
        </div>`;
}

function renderBars({ sentence, bars, caption }) {
    return `
        <div class="bars-slide">
            <p class="sample-sentence">${sentence}</p>
            <figure>
                <figcaption>${caption}</figcaption>
                <dl class="bars">${renderEach(bars, ([word, percent]) => `
                    <div>
                        <dt>${word}</dt>
                        <dd style="--share: ${percent}">
                            <span>${percent}</span>
                        </dd>
                    </div>`)}
                </dl>
            </figure>
        </div>`;
}

/** Render three buckets for sorting information. */
function renderBuckets({ buckets }) {
    return `
        <div class="buckets">${renderEach(buckets, bucket => `
            <div class="callout callout-${bucket.tone}">
                ${drawBucket()}
                <h3 class="callout-label">
                    ${renderIcon(bucket.icon)} ${bucket.label}
                </h3>
                <p>${bucket.text}</p>
            </div>`)}
        </div>`;
}

function renderMessages({ messages, callout }) {
    return `
        <div class="messages">
            ${renderEach(messages, renderMessage)}
            ${messages.length === 1 ? renderCallout(callout) : ''}
        </div>`;
}

/** Match each layout name used in the data files to its renderer. */
const layouts = {
    points: renderPoints,
    diagram: renderDiagramSlide,
    promptCompare: renderPromptCompare,
    panels: renderPanels,
    table: renderTable,
    steps: renderSteps,
    prompt: renderPromptSlide,
    bars: renderBars,
    buckets: renderBuckets,
    messages: renderMessages,
};

/** Render the body of a slide and the callout below it, if it has one. */
export function renderLayout(slide) {
    const isCalloutPlaced = slide.messages?.length === 1;
    const callout = slide.callout && !isCalloutPlaced ?
        renderCallout(slide.callout) : '';
    return layouts[slide.layout](slide) + callout;
}
