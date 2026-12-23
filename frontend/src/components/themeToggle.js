const storageKey = 'theme';

/** Return the theme the page is showing now. */
function readTheme() {
    return document.documentElement.dataset.theme;
}

/** Return the other theme. */
function findOtherTheme() {
    return readTheme() === 'dark' ? 'light' : 'dark';
}

/** Save the theme choice. The site stores nothing else. */
function saveTheme(theme) {
    try {
        localStorage.setItem(storageKey, theme);
    } catch {
        // Private windows can block storage. The choice then lasts one page.
    }
}

/** Set up a button that switches theme. Return the switch function. */
export function setUpThemeToggle(button) {
    function showLabel() {
        button.textContent = findOtherTheme() === 'dark' ?
            'Dark theme' : 'Light theme';
    }

    function switchTheme() {
        const theme = findOtherTheme();
        document.documentElement.dataset.theme = theme;
        saveTheme(theme);
        showLabel();
    }

    button.addEventListener('click', switchTheme);
    showLabel();
    return switchTheme;
}
