// Line icons on a 24 by 24 grid. Each shape differs, so it can be told apart
// without color.
const paths = {
    concept: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
    example: '<path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/>',
    exercise: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
    verify: '<circle cx="10" cy="10" r="6"/>' +
        '<path d="M15 15l6 6M7 10l2 2 4-4"/>',
    caution: '<path d="M12 3l10 18H2zM12 10v5M12 18v.01"/>',
    never: '<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
    tip: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0l-1 2H9z"/>',
    strong: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    weak: '<path d="M4 4h16v16H4zM9 9l6 6M15 9l-6 6"/>',
};

/** Return a decorative icon. A text label must always sit beside it. */
export function renderIcon(name) {
    return `
        <svg class="icon" viewBox="0 0 24 24" width="24" height="24"
            aria-hidden="true">${paths[name]}</svg>`;
}
