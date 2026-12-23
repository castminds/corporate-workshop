// Original line diagrams. Colors come from theme.css, so they follow the
// theme. Every diagram has a full description for screen readers, and the
// deck repeats that description in the speaker notes.

const arrowHead = 7;

/** Draw a straight arrow that ends at the second point. */
function renderArrow(startX, startY, endX, endY) {
    const angle = Math.atan2(endY - startY, endX - startX);
    const wings = [angle + 2.5, angle - 2.5].map(wing => [
        endX + arrowHead * 1.5 * Math.cos(wing),
        endY + arrowHead * 1.5 * Math.sin(wing),
    ].map(Math.round).join(' '));
    return `
        <path d="M${startX} ${startY}L${endX} ${endY}
            M${wings[0]}L${endX} ${endY}L${wings[1]}"/>`;
}

/** Draw a rounded box with a title and up to two lines of detail. */
function renderBox({ x, y, width, height, title, lines = [], tone = '' }) {
    const details = lines.map((line, index) => `
        <text x="${x + 20}" y="${y + 76 + index * 32}">${line}</text>`);
    return `
        <rect class="shape ${tone}" x="${x}" y="${y}" width="${width}"
            height="${height}" rx="12"/>
        <text class="title" x="${x + 20}" y="${y + 38}">${title}</text>
        ${details.join('')}`;
}

/** Wrap drawing parts in an SVG with a short label. */
function renderDrawing({ width, height, label }, content) {
    return `
        <svg class="diagram" viewBox="0 0 ${width} ${height}"
            width="${width}" height="${height}" role="img"
            aria-label="${label}">${content}</svg>`;
}

function drawPromptFramework() {
    const parts = [
        ['1. Task', ['What you want done,', 'starting with a verb']],
        ['2. Context', ['What a new colleague', 'would need to know']],
        ['3. Constraints', ['Limits, facts to use,', 'and things to avoid']],
        ['4. Format', ['The shape and length', 'of the answer']],
        ['5. Audience', ['Who will read it, and', 'what they know']],
        ['6. Success criteria', ['How you will judge', 'whether it worked']],
    ];
    const boxes = parts.map(([title, lines], index) => {
        const x = 1 + (index % 3) * 391;
        const y = index < 3 ? 1 : 201;
        const hasArrow = index % 3 < 2;
        return renderBox({
            x, y, width: 350, height: 126, title, lines,
            tone: index === 5 ? 'shape-accent' : '',
        }) + (hasArrow ? renderArrow(x + 356, y + 62, x + 384, y + 62) : '');
    });
    // The last arrow leads from the end of row one to the start of row two.
    const turn = `<path d="M958 131V163H176V170"/>
        ${renderArrow(176, 168, 176, 194)}`;
    return renderDrawing(
        { width: 1134, height: 330, label: 'Six parts of a useful prompt' },
        boxes.join('') + turn,
    );
}

function drawDelegation() {
    const parts = [
        ['1. Source', ['Which message', 'or calendar?']],
        ['2. Action', ['What exactly', 'should it do?']],
        ['3. Constraints', ['What to include,', 'avoid, or ask?']],
        ['4. Confirmation', ['What must you', 'approve first?']],
    ];
    const steps = parts.map(([title, lines], index) => {
        const x = 1 + index * 295;
        const arrow = index === 0 ? '' :
            renderArrow(x - 38, 70, x - 7, 70);
        return `
            <g class="fragment rise">
                ${arrow}
                ${renderBox({
                    x, y: 1, width: 248, height: 138, title, lines,
                    tone: index === 3 ? 'shape-accent' : '',
                })}
            </g>`;
    });
    return renderDrawing(
        { width: 1136, height: 142, label: 'Delegate in four parts' },
        steps.join(''),
    );
}

function drawVerificationLoop() {
    const nodes = [
        ['1. Mark', 130, 1, ''],
        ['2. Match', 269, 121, ''],
        ['3. Find gaps', 120, 241, ''],
        ['4. Decide', 1, 121, 'shape-accent'],
    ];
    const boxes = nodes.map(([title, x, y, tone]) => {
        const width = title === '3. Find gaps' ? 180 : 150;
        return renderBox({ x, y, width, height: 60, title, tone });
    });
    const arrows = [
        renderArrow(288, 48, 336, 112),
        renderArrow(336, 189, 296, 236),
        renderArrow(112, 254, 78, 190),
        renderArrow(78, 114, 122, 48),
    ];
    return renderDrawing(
        { width: 420, height: 302, label: 'The verification loop' },
        boxes.join('') + arrows.join(''),
    );
}

function drawWeekGrid() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    // Each day lists its blocks as a name and a height in grid rows.
    const plans = [
        [['Plan', 1], ['Focus', 2], ['Meet', 1], ['Open', 1]],
        [['Focus', 2], ['Meet', 2], ['Open', 1]],
        [['Meet', 1], ['Focus', 2], ['Email', 1], ['Open', 1]],
        [['Focus', 2], ['Meet', 1], ['Email', 1], ['Open', 1]],
        [['Focus', 2], ['Email', 1], ['Open', 1], ['Wrap', 1]],
    ];
    const tones = { Focus: 'shape-accent', Open: 'shape-quiet' };
    const columns = plans.map((plan, day) => {
        const x = 1 + day * 90;
        let y = 34;
        const blocks = plan.map(([name, rows]) => {
            const height = rows * 56 - 6;
            const block = `
                <rect class="shape ${tones[name] ?? ''}" x="${x}" y="${y}"
                    width="82" height="${height}" rx="8"/>
                <text class="small" x="${x + 10}" y="${y + 33}">${name}</text>`;
            y += height + 6;
            return block;
        });
        return `<text class="small" x="${x + 10}" y="22">${days[day]}</text>
            ${blocks.join('')}`;
    });
    return renderDrawing(
        { width: 444, height: 310, label: 'A weekly planning grid' },
        columns.join(''),
    );
}

/** Draw one bucket for the data-sorting slide. */
export function drawBucket() {
    return `
        <svg class="diagram bucket" viewBox="0 0 96 64" width="96"
            height="64" aria-hidden="true">
            <path class="shape" d="M14 24l8 38h52l8-38"/>
            <ellipse class="shape" cx="48" cy="24" rx="34" ry="8"/>
            <path d="M34 4h28v16M34 4v16M41 11h14"/>
        </svg>`;
}

export const diagrams = {
    promptFramework: {
        draw: drawPromptFramework,
        description: 'A path through six boxes: task, context, constraints, ' +
            'format, audience, and success criteria. The last box is ' +
            'highlighted, because it tells you when the prompt has worked.',
    },
    delegation: {
        draw: drawDelegation,
        description: 'Four boxes joined by arrows: source, action, ' +
            'constraints, and confirmation. Confirmation is highlighted, ' +
            'because nothing is saved or sent until you approve it.',
    },
    verificationLoop: {
        draw: drawVerificationLoop,
        description: 'A loop of four steps: mark the claims, match each one ' +
            'to the source, find gaps, and decide. An arrow leads from ' +
            'decide back to mark, because a corrected draft is checked again.',
    },
    weekGrid: {
        draw: drawWeekGrid,
        description: 'Five workdays as columns. Every day has a two-row ' +
            'focus block and an open block for overflow. Meetings, email, ' +
            'and planning fill the rest, and Friday ends with a wrap-up.',
    },
};

/** Render a diagram with its hidden long description. */
export function renderDiagram(name) {
    const { draw, description } = diagrams[name];
    return `
        <figure class="figure">
            ${draw()}
            <figcaption class="visually-hidden">${description}</figcaption>
        </figure>`;
}
