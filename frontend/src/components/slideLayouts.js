// Each layout turns one slide object from data/modules into HTML. The text
// comes only from those files, so it is inserted without escaping.

/** Join the HTML for each item in a list. */
function renderEach(items, renderItem) {
    return items.map(renderItem).join('');
}

/** Render a titled row, used for lists of ideas. */
function renderRow([term, detail]) {
    return `<div class="row"><dt>${term}</dt><dd>${detail}</dd></div>`;
}

/** Render the sidebar that maps an idea onto three common tools. */
function renderToolBox(tools) {
    if (!tools) {
        return '';
    }
    return `
        <div class="tool-box">
            <h3>In your tool</h3>
            <dl>${renderEach(tools, renderRow)}</dl>
            <p>Verify in your tool, interfaces change.</p>
        </div>`;
}

function renderPoints({ items, lead, tools }) {
    return `
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        <div class="${tools ? 'with-tools' : ''}">
            <dl class="rows">${renderEach(items, renderRow)}</dl>
            ${renderToolBox(tools)}
        </div>`;
}

function renderCompare({ lead, panels, footnote }) {
    return `
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        <div class="panels">
            ${renderEach(panels, ({ label, text, isStrong }) => `
                <div class="panel ${isStrong ? 'panel-strong' : ''}">
                    <h3>${label}</h3>
                    ${renderEach([text].flat(), line => `<p>${line}</p>`)}
                </div>`)}
        </div>
        ${footnote ? `<p class="footnote">${footnote}</p>` : ''}`;
}

function renderTable({ headers, rows, footnote }) {
    return `
        <table>
            <thead><tr>${renderEach(headers, header => `
                <th scope="col">${header}</th>`)}</tr></thead>
            <tbody>${renderEach(rows, ([first, ...cells]) => `
                <tr>
                    <th scope="row">${first}</th>
                    ${renderEach(cells, cell => `<td>${cell}</td>`)}
                </tr>`)}</tbody>
        </table>
        ${footnote ? `<p class="footnote">${footnote}</p>` : ''}`;
}

function renderSteps({ steps, footnote }) {
    return `
        <ol class="steps">${renderEach(steps, ([name, detail]) => `
            <li><h3>${name}</h3><p>${detail}</p></li>`)}
        </ol>
        ${footnote ? `<p class="footnote">${footnote}</p>` : ''}`;
}

function renderPrompt({ lead, prompt, aside }) {
    return `
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        <div class="prompt-slide">
            <div class="panel panel-strong">
                ${renderEach(prompt, line => `<p>${line}</p>`)}
            </div>
            <dl class="prompt-notes">${renderEach(aside, renderRow)}</dl>
        </div>`;
}

function renderBars({ lead, bars, caption }) {
    return `
        <div class="bars-slide">
            <p class="sample-sentence">${lead}</p>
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

function renderColumns({ columns, footnote }) {
    return `
        <div class="columns">${renderEach(columns, column => `
            <div class="panel ${column.tone ?? ''}">
                <h3>${column.label}</h3>
                <ul>${renderEach(column.items, item => `<li>${item}</li>`)}</ul>
            </div>`)}
        </div>
        ${footnote ? `<p class="footnote">${footnote}</p>` : ''}`;
}

function renderSchedule({ blocks, footnote }) {
    return `
        <ol class="schedule">${renderEach(blocks, block => `
            <li class="${block.isFocus ? 'is-focus' : ''}"
                style="--length: ${block.length}">
                <span>${block.time}</span>
                <strong>${block.label}</strong>
                <span>${block.detail}</span>
            </li>`)}
        </ol>
        ${footnote ? `<p class="footnote">${footnote}</p>` : ''}`;
}

/** Match each layout name used in the data files to its renderer. */
export const slideLayouts = {
    points: renderPoints,
    compare: renderCompare,
    table: renderTable,
    steps: renderSteps,
    prompt: renderPrompt,
    bars: renderBars,
    columns: renderColumns,
    schedule: renderSchedule,
};
