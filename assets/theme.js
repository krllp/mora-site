(function () {
  var saved = localStorage.getItem('mora-site-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  }

  function updateIcons(theme) {
    var dark = theme === 'dusk' || theme === 'night' ||
      (!theme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.querySelectorAll('img[data-light][data-dark]').forEach(function (img) {
      img.src = dark ? img.getAttribute('data-dark') : img.getAttribute('data-light');
    });
  }

  function updateButtons(theme) {
    document.querySelectorAll('.theme-btn[data-set-theme]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-set-theme') === theme);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var current = document.documentElement.getAttribute('data-theme') || '';
    updateIcons(current);
    updateButtons(current);

    document.querySelectorAll('.theme-btn[data-set-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-set-theme');
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('mora-site-theme', next);
        updateIcons(next);
        updateButtons(next);
      });
    });
  });
})();
