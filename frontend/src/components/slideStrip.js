/** Connect the previous and next buttons to the scrolling slide strip. */
export function setUpSlideStrip(strip, previousButton, nextButton) {
    const slides = [...strip.children];

    /** Return the index of the slide nearest the left edge. */
    function findCurrentIndex() {
        const distances = slides.map(slide => Math.abs(
            slide.offsetLeft - strip.offsetLeft - strip.scrollLeft
        ));
        return distances.indexOf(Math.min(...distances));
    }

    /** Scroll by a number of slides. The browser stops at each end. */
    function moveBy(step) {
        const lastIndex = slides.length - 1;
        const target = findCurrentIndex() + step;
        const index = Math.min(Math.max(target, 0), lastIndex);
        strip.scrollTo({
            left: slides[index].offsetLeft - strip.offsetLeft,
        });
    }

    previousButton.addEventListener('click', () => moveBy(-1));
    nextButton.addEventListener('click', () => moveBy(1));
    previousButton.parentElement.hidden = false;
}
