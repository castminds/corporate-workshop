/** Return the slides that a module contributes to the 90-minute session. */
export function listCoreSlides(module) {
    return [module.goal, ...module.slides, module.exercise];
}

/** Return the slides that a module keeps in the appendix. */
export function listAppendixSlides(module) {
    return [...module.appendix, module.mistakes];
}

/** Add up the planned minutes for a list of slides. */
export function addMinutes(slides) {
    return slides.reduce((total, slide) => total + slide.minutes, 0);
}

/** Return a length of time in words, such as "5 minutes". */
export function describeMinutes(minutes) {
    return minutes === 1 ? '1 minute' : `${minutes} minutes`;
}
