// This runs before the page is drawn, so the wrong theme never flashes.
(function applyTheme() {
    let saved = null;
    try {
        saved = localStorage.getItem('theme');
    } catch {
        // Storage can be blocked. The system setting is used in that case.
    }
    const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
    const isPrinting = location.search.includes('print-pdf');
    const theme = saved ?? (prefersDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = isPrinting ? 'light' : theme;
}());
