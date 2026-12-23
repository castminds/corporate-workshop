/** Return every slide of a module, in the order the deck shows them. */
export function listSlides(module) {
    return [
        module.opener,
        module.goal,
        ...module.slides,
        module.exercise,
        ...(module.debrief ?? []),
        module.mistakes,
        module.recap,
    ];
}

/** Add up the planned minutes for a list of slides. */
export function addMinutes(slides) {
    return slides.reduce((total, slide) => total + slide.minutes, 0);
}

/** Return the planned length of a module in minutes. */
export function getModuleMinutes(module) {
    return addMinutes(listSlides(module));
}

/** Return a length of time in words, such as "30 seconds". */
export function describeMinutes(minutes) {
    if (minutes < 1) {
        return `${minutes * 60} seconds`;
    }
    return minutes === 1 ? '1 minute' : `${minutes} minutes`;
}
