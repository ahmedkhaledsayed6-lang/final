const themeSwitch = document.getElementById('theme-switch');
if (localStorage.getItem('darkmode') === 'active') {
    document.body.classList.add('darkmode');
}
themeSwitch.addEventListener('click', () => {
    document.body.classList.toggle('darkmode');
    const isDark = document.body.classList.contains('darkmode');
    localStorage.setItem('darkmode', isDark ? 'active' : null);
});