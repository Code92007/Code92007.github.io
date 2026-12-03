(() => {
  'use strict';
  const storage = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Browsing remains available without local storage. */ } }
  };
  const cards = [...document.querySelectorAll('.site-card')];
  const sections = [...document.querySelectorAll('.category')];
  const filters = [...document.querySelectorAll('.filter')];
  const search = document.querySelector('#site-search');
  const clearSearch = document.querySelector('#clear-search');
  const empty = document.querySelector('#empty-state');
  const resultsLine = document.querySelector('#results-line');
  const favoritesCount = document.querySelector('#favorites-count');
  const toast = document.querySelector('#toast');
  const validIds = new Set(cards.map(card => card.dataset.id));
  const saved = storage.get('wannafly:favorites', []);
  const favorites = new Set(Array.isArray(saved) ? saved.filter(id => validIds.has(id)) : []);
  let activeFilter = 'all';
  let toastTimer;

  function announce(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  function update() {
    const query = search.value.trim().toLocaleLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    let visible = 0;
    cards.forEach(card => {
      const haystack = `${card.textContent} ${card.dataset.keywords} ${card.querySelector('.card-link').href}`.toLocaleLowerCase();
      const matchesCategory = activeFilter === 'all' || activeFilter === card.dataset.category || (activeFilter === 'favorites' && favorites.has(card.dataset.id));
      card.hidden = !matchesCategory || !words.every(word => haystack.includes(word));
      if (!card.hidden) visible++;
      const button = card.querySelector('.favorite-button');
      const isFavorite = favorites.has(card.dataset.id);
      button.setAttribute('aria-pressed', String(isFavorite));
      button.setAttribute('aria-label', `${isFavorite ? '取消收藏' : '收藏'}${card.querySelector('h3').textContent}`);
      button.title = isFavorite ? '取消收藏' : '收藏小站';
    });
    sections.forEach(section => {
      const count = section.querySelectorAll('.site-card:not([hidden])').length;
      section.hidden = count === 0;
      section.querySelector('.site-grid').dataset.visible = count;
      section.querySelector('.section-count').textContent = `${count} 个小站`;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter)));
    favoritesCount.textContent = favorites.size;
    clearSearch.hidden = !search.value;
    document.querySelector('#search-shortcut').hidden = !!search.value;
    empty.hidden = visible > 0;
    const isEmptyFavorites = activeFilter === 'favorites' && favorites.size === 0;
    document.querySelector('#empty-title').textContent = isEmptyFavorites ? '把喜欢的小站，放在手边' : '还没找到这个小站';
    document.querySelector('#empty-description').textContent = isEmptyFavorites ? '点击卡片右上角的星星，就能在这里找到它。' : '换个关键词试试，或者回到全部小站逛一逛。';
    const hasConstraint = !!query || activeFilter !== 'all';
    resultsLine.hidden = !hasConstraint || visible === 0;
    resultsLine.textContent = query ? `找到 ${visible} 个相关小站` : `这里有 ${visible} 个${activeFilter === 'favorites' ? '收藏的' : ''}小站`;
  }

  filters.forEach(button => button.addEventListener('click', () => { activeFilter = button.dataset.filter; update(); }));
  search.addEventListener('input', update);
  clearSearch.addEventListener('click', () => { search.value = ''; update(); search.focus(); });
  document.querySelector('#reset-filters').addEventListener('click', () => { activeFilter = 'all'; search.value = ''; update(); });

  cards.forEach(card => card.querySelector('.favorite-button').addEventListener('click', () => {
    const id = card.dataset.id;
    const removing = favorites.has(id);
    if (removing) favorites.delete(id); else favorites.add(id);
    storage.set('wannafly:favorites', [...favorites]);
    const focusWillHide = removing && activeFilter === 'favorites';
    update();
    if (focusWillHide) document.querySelector('[data-filter="favorites"]').focus();
    announce(removing ? '已取消收藏' : '已加入收藏，喜欢的小站随时回来');
  }));

  document.addEventListener('keydown', event => {
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); search.focus(); }
    if (event.key === 'Escape' && document.activeElement === search) {
      if (search.value) { search.value = ''; update(); } else search.blur();
    }
  });

  const random = document.querySelector('#random-site');
  function pickRandom() {
    const candidates = cards.filter(card => card.querySelector('.card-link').href !== random.href);
    const card = candidates[Math.floor(Math.random() * candidates.length)];
    random.href = card.querySelector('.card-link').href;
  }
  pickRandom();
  random.addEventListener('click', pickRandom);
  window.addEventListener('storage', event => {
    if (event.key === 'wannafly:favorites' || event.key === null) {
      const value = storage.get('wannafly:favorites', []);
      favorites.clear();
      if (Array.isArray(value)) value.filter(id => validIds.has(id)).forEach(id => favorites.add(id));
      update();
    }
  });
  update();
})();
