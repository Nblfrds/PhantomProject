const toggleBtn = document.getElementById('theme-toggle');
const STORAGE_KEY = 'site-theme';

const themes = [
    {id: 'light', label: 'Light'},
    {id: 'dark', label: 'Dark'},
    {id: 'favorite', label: 'Favorite'}
];

let currentIndex = 0;

function applyTheme(index) {
    const safeIndex = (index + themes.length) % themes.length;
    currentIndex = safeIndex;
    const activeTheme = themes[currentIndex];

    document.body.setAttribute('data-theme', activeTheme.id);
    toggleBtn.textContent = `Theme: ${activeTheme.label}`;
    localStorage.setItem(STORAGE_KEY, activeTheme.id);
}

const savedTheme = localStorage.getItem(STORAGE_KEY);
const savedIndex = themes.findIndex(theme => theme.id === savedTheme);
applyTheme(savedIndex !== -1 ? savedIndex : 0);

toggleBtn.addEventListener('click', () => {
    applyTheme(currentIndex + 1);
});