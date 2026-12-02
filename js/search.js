(function () {
  var toggle = document.querySelector('.search-toggle');
  var panel = document.getElementById('site-search');
  if (!toggle || !panel) return;
  var input = document.getElementById('site-search-input');
  var form = panel.querySelector('form');
  var results = panel.querySelector('.search-results');
  var index = null;

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadIndex() {
    if (index) return Promise.resolve(index);
    return fetch('/search.json').then(function (r) { return r.json(); })
      .then(function (data) { index = data; return index; });
  }

  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    var words = q.split(/\s+/);
    return index.filter(function (page) {
      var hay = (page.title + ' ' + page.h1 + ' ' +
        page.description + ' ' + page.url).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    }).slice(0, 8);
  }

  function render(matches) {
    if (!matches.length) {
      results.innerHTML = '<li class="search-none">Nothing on the site ' +
        'matches. <a href="/404.html">See the not found page</a>.</li>';
      return;
    }
    results.innerHTML = matches.map(function (p) {
      return '<li><a href="' + esc(p.url) + '">' + esc(p.title) + '</a></li>';
    }).join('');
  }

  toggle.addEventListener('click', function () {
    var open = panel.hidden;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      input.focus();
      loadIndex().catch(function () {});
    }
  });

  input.addEventListener('input', function () {
    loadIndex().then(function () { render(search(input.value)); })
      .catch(function () {});
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) return;
    loadIndex().then(function () {
      var matches = search(q);
      if (!matches.length) {
        window.location.href = '/404.html';
      } else if (matches.length === 1) {
        window.location.href = matches[0].url;
      } else {
        render(matches);
      }
    }).catch(function () {
      window.location.href = '/404.html';
    });
  });
})();
