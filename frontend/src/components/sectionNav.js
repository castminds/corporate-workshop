/** Mark the menu link for the section that is on screen. */
export function setUpSectionNav(nav) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.querySelector(link.hash));

    function markCurrent() {
        const isAtEnd = window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;
        const line = window.innerHeight / 3;
        const current = isAtEnd ?
            sections.length - 1 :
            sections.findLastIndex(section => (
                section.getBoundingClientRect().top <= line
            ));
        links.forEach((link, index) => {
            if (index === current) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    window.addEventListener('scroll', markCurrent, { passive: true });
    window.addEventListener('resize', markCurrent);
    markCurrent();
}
