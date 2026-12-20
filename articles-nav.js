(function () {
  function injectArticlesLinks() {
    // 1. Desktop top navigation bar
    const desktopNav = document.getElementById('desktopNav');
    if (desktopNav && !desktopNav.querySelector('a[href="./articles.html"]')) {
      const link = document.createElement('a');
      link.href = './articles.html';
      link.className = 'nav-link';
      link.textContent = 'Articles';
      link.setAttribute('data-interactive', 'true');
      const contactLink = desktopNav.querySelector('[data-nav="contact"]');
      if (contactLink) {
        desktopNav.insertBefore(link, contactLink);
      } else {
        desktopNav.appendChild(link);
      }
    }

    // 2. Mobile menu drawer
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu && !mobileMenu.querySelector('a[href="./articles.html"]')) {
      const mLink = document.createElement('a');
      mLink.href = './articles.html';
      mLink.textContent = 'Articles';
      mLink.setAttribute('data-interactive', 'true');
      const mContact = mobileMenu.querySelector('[data-nav="contact"]');
      if (mContact) {
        mobileMenu.insertBefore(mLink, mContact);
      } else {
        mobileMenu.appendChild(mLink);
      }
    }

    // 3. Floating section dock
    const dock = document.getElementById('sectionDock');
    if (dock && !dock.querySelector('a[href="./articles.html"]')) {
      const dLink = document.createElement('a');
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
      const dContact = dock.querySelector('[data-nav="contact"]');
      if (dContact) {
        dock.insertBefore(dLink, dContact);
      } else {
        dock.appendChild(dLink);
      }
    }

    // 4. Sync theme choice with articles.html
    try {
      const THEME_KEY = 'abhay_portfolio_theme';
      const saveTheme = function () {
        const isLight = document.documentElement.classList.contains('light');
        localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
      };
      const pullCord = document.getElementById('pullCord');
      if (pullCord) {
        pullCord.addEventListener('click', function () { setTimeout(saveTheme, 50); });
      }
      if (localStorage.getItem(THEME_KEY) === 'light') {
        document.documentElement.classList.add('light');
      }
    } catch (e) {
      // Ignore storage access errors
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectArticlesLinks);
  } else {
    injectArticlesLinks();
  }
})();
