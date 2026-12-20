(function () {
  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function injectStyles() {
    if (document.getElementById('articles-home-styles')) return;
    var style = document.createElement('style');
    style.id = 'articles-home-styles';
    style.textContent = [
      '.home-articles-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;margin-top:28px;}',
      '.home-article-card{display:flex;flex-direction:column;border-radius:12px;border:1px solid var(--border);background:var(--bg-card);overflow:hidden;text-decoration:none;color:inherit;transition:transform .22s ease,border-color .22s ease,background-color .22s ease;}',
      '.home-article-card:hover{transform:translateY(-4px);border-color:var(--border-hover);background:var(--bg-card-hover);}',
      '.home-article-cover{width:100%;height:170px;object-fit:cover;display:block;border-bottom:1px solid var(--border);background:var(--bg-elevated);}',
      '.home-article-body{padding:18px 20px;display:flex;flex-direction:column;gap:10px;flex:1;}',
      '.home-article-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:var(--font-mono);font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;}',
      '.home-article-badge{padding:3px 9px;border-radius:6px;border:1px solid var(--border-hover);color:var(--accent);background:rgba(0,208,156,.1);}',
      '.home-article-date{color:var(--text-dark,#64748b);}',
      '.home-article-title{font-family:var(--font-display);font-size:1.18rem;line-height:1.3;margin:0;color:var(--text);}',
      '.home-article-summary{margin:0;font-size:.9rem;color:var(--text-muted);flex:1;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;}',
      '.home-article-foot{display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid var(--border);font-family:var(--font-mono);font-size:.74rem;color:var(--accent);}',
      '.home-articles-cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:26px;}',
      '.home-articles-btn{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:8px;font-family:var(--font-mono);font-size:.76rem;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;border:1px solid var(--border-hover);background:rgba(0,208,156,.12);color:var(--accent);transition:all .2s ease;}',
      '.home-articles-btn:hover{background:var(--accent);color:#041510;}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function injectNavLinks() {
    // 1. Desktop top navigation bar
    var desktopNav = document.getElementById('desktopNav');
    if (desktopNav && !desktopNav.querySelector('a[href="./articles.html"]')) {
      var link = document.createElement('a');
      link.href = './articles.html';
      link.className = 'nav-link';
      link.textContent = 'Articles';
      link.setAttribute('data-interactive', 'true');
      var contactLink = desktopNav.querySelector('[data-nav="contact"]');
      if (contactLink) desktopNav.insertBefore(link, contactLink);
      else desktopNav.appendChild(link);
    }

    // 2. Mobile menu drawer
    var mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu && !mobileMenu.querySelector('a[href="./articles.html"]')) {
      var mLink = document.createElement('a');
      mLink.href = './articles.html';
      mLink.textContent = 'Articles';
      mLink.setAttribute('data-interactive', 'true');
      var mContact = mobileMenu.querySelector('[data-nav="contact"]');
      if (mContact) mobileMenu.insertBefore(mLink, mContact);
      else mobileMenu.appendChild(mLink);
    }

    // 3. Floating section dock
    var dock = document.getElementById('sectionDock');
    if (dock && !dock.querySelector('a[href="./articles.html"]')) {
      var dLink = document.createElement('a');
      dLink.href = './articles.html';
      dLink.className = 'dock-item';
      dLink.setAttribute('aria-label', 'Articles');
      dLink.setAttribute('data-interactive', 'true');
      dLink.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
        '<polyline points="14 2 14 8 20 8"></polyline>' +
        '<line x1="8" y1="13" x2="16" y2="13"></line>' +
        '<line x1="8" y1="17" x2="14" y2="17"></line>' +
        '</svg>' +
        '<span class="dock-tooltip">Articles</span>';
      var dContact = dock.querySelector('[data-nav="contact"]');
      if (dContact) dock.insertBefore(dLink, dContact);
      else dock.appendChild(dLink);
    }
  }

  function injectArticlesSection() {
    if (document.getElementById('articles')) return;
    var contact = document.getElementById('contact');
    if (!contact || !contact.parentNode) return;

    injectStyles();

    var section = document.createElement('section');
    section.id = 'articles';
    section.className = 'section';
    section.innerHTML =
      '<div class="container">' +
        '<div class="section-header">' +
          '<div class="section-eyebrow">05.5 / PUBLICATIONS</div>' +
          '<h2 class="section-title">Articles &amp; Research Notes</h2>' +
          '<p class="section-subtitle">Guides, technical analysis notes, PDF reports, and market commentary published directly in the portfolio.</p>' +
        '</div>' +
        '<div class="home-articles-grid" id="homeArticlesGrid"></div>' +
        '<div class="home-articles-cta">' +
          '<a class="home-articles-btn" href="./articles.html" data-interactive="true">Open Articles Desk →</a>' +
        '</div>' +
      '</div>';

    contact.parentNode.insertBefore(section, contact);

    fetch('./articles.json', { cache: 'no-store' })
      .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
      .then(function (data) {
        var list = Array.isArray(data) ? data : (data.articles || []);
        var grid = document.getElementById('homeArticlesGrid');
        if (!grid) return;
        if (!list.length) {
          grid.innerHTML = '<p style="color:var(--text-muted);">No articles published yet.</p>';
          return;
        }
        grid.innerHTML = list.slice(0, 6).map(function (a) {
          var cover = a.coverImage
            ? '<img class="home-article-cover" src="' + escapeHtml(a.coverImage) + '" alt="' + escapeHtml(a.title) + '" loading="lazy" />'
            : '';
          var href = './articles.html?id=' + encodeURIComponent(a.id);
          return (
            '<a class="home-article-card glass-card" href="' + href + '" data-interactive="true">' +
              cover +
              '<div class="home-article-body">' +
                '<div class="home-article-top">' +
                  '<span class="home-article-badge">' + escapeHtml(a.category || 'ARTICLE') + '</span>' +
                  '<span class="home-article-date">' + escapeHtml(a.date || '') + '</span>' +
                '</div>' +
                '<h3 class="home-article-title">' + escapeHtml(a.title) + '</h3>' +
                '<p class="home-article-summary">' + escapeHtml(a.summary || '') + '</p>' +
                '<div class="home-article-foot">' +
                  '<span>' + escapeHtml(a.readTime || 'Read') + '</span>' +
                  '<span>Read Article →</span>' +
                '</div>' +
              '</div>' +
            '</a>'
          );
        }).join('');
      })
      .catch(function () {
        // Leave the Open Articles Desk button visible even if preview fetch fails
      });
  }

  function syncTheme() {
    try {
      var THEME_KEY = 'abhay_portfolio_theme';
      var pullCord = document.getElementById('pullCord');
      if (pullCord) {
        pullCord.addEventListener('click', function () {
          setTimeout(function () {
            var isLight = document.documentElement.classList.contains('light');
            localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
          }, 50);
        });
      }
      if (localStorage.getItem(THEME_KEY) === 'light') {
        document.documentElement.classList.add('light');
      }
    } catch (e) {
      // Ignore storage access errors
    }
  }

  function init() {
    injectNavLinks();
    injectArticlesSection();
    syncTheme();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
