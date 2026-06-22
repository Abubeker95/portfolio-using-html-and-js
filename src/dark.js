const themeToggleBtns = document.querySelectorAll('.theme-toggle');

// Load saved theme
if (localStorage.getItem('theme') === 'light-mode') {
  document.documentElement.classList.add('light-mode');
}

themeToggleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-mode');

    if (document.documentElement.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light-mode');
    } else {
      localStorage.removeItem('theme');
    }
  });
});

