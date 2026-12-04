(() => {
  const data = window.campaignContent;
  const dialog = document.querySelector('#material-dialog');
  const $ = (selector) => document.querySelector(selector);
  const safe = (value = '') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const multiline = (value = '') => safe(value).replace(/\n/g, '<br>');
  const openDetail = (item, type) => {
    $('#dialog-kicker').textContent = item.format || item.kind || item.category || type;
    $('#dialog-title').textContent = item.title.replace(/<[^>]*>/g, ' ').replace(/\s+/g,' ').trim();
    $('#dialog-summary').textContent = item.caption || item.deck || item.body || '';
    $('#dialog-body').textContent = item.body || '';
    $('#dialog-purpose').textContent = item.purpose || 'Add the purpose for this campaign material.';
    $('#dialog-audience').textContent = `${item.audience || ''}${item.next ? ` ${item.next}` : ''}`;
    $('#dialog-image').src = item.image || '';
    $('#dialog-image').alt = 'Campaign material concept preview';
    $('#dialog-label').textContent = 'CAMPAIGN CONCEPT · REPLACE WITH GROUP ART';
    $('#dialog-art-title').textContent = item.title.replace(/<[^>]*>/g, ' ').replace(/\s+/g,' ').trim();
    dialog.showModal();
  };
  const button = (className, label, inner, callback) => {
    const el = document.createElement('button'); el.type='button'; el.className=className; el.setAttribute('aria-label',label); el.innerHTML=inner;
    el.addEventListener('click', callback); return el;
  };

  const social = $('#social-grid');
  data.social.forEach((item, i) => {
    const card = button('social-card reveal', `Open ${item.format} concept: ${item.title.replace(/\n/g,' ')}`,
      `<div class="ig-head"><span class="ig-avatar">F</span><span>fairfieldstags<br><small>CAMPAIGN CONCEPT</small></span><b>•••</b></div><div class="social-art" style="--photo:url('${safe(item.image)}')"><span class="art-stamp">${safe(item.kind)}</span><span class="art-headline">${multiline(item.title)}</span><span class="art-lockup">MAKE IT A STAG THING. <i>↗</i></span><span class="placeholder-tag">SAMPLE ART</span></div><div class="ig-actions"><span>♡　◯　➤</span><span>•••</span></div><div class="social-copy"><b>${safe(item.format)}</b><p>${safe(item.caption)}</p><span class="tap-note">TAP TO EXPLORE ↗</span></div>`,
      () => openDetail(item, 'SOCIAL FEED'));
    social.append(card);
  });

  const newsroom = $('#newsroom-list');
  data.stories.forEach((item, i) => {
    const row = button('news-card reveal', `Open newsroom placeholder: ${item.category}`,
      `<span class="news-number">0${i+1}</span><span class="news-image" style="--photo:url('${safe(item.image)}')"><i>STORY IMAGE PLACEHOLDER</i></span><span class="news-copy"><span class="news-meta">${safe(item.category)} <b>·</b> ${safe(item.date)}</span><strong>${safe(item.title)}</strong><span class="news-deck">${safe(item.deck)}</span><span class="news-link">OPEN ARTICLE PREVIEW <b>↗</b></span></span>`,
      () => openDetail(item, 'NEWSROOM ARTICLE'));
    newsroom.append(row);
  });

  const flyers = $('#flyer-grid');
  data.flyers.forEach((item, i) => {
    const card = button('flyer-card reveal', `View larger: ${item.kind} flyer concept`,
      `<div class="flyer-art" style="--photo:url('${safe(item.image)}')"><span class="flyer-top">FAIRFIELD BASKETBALL <i>✳</i> ${String(i+1).padStart(2,'0')}</span><strong>${multiline(item.title)}</strong><span class="flyer-date">${safe(item.details)}</span><span class="flyer-bottom">SHOW UP. CHEER LOUD. SUPPORT YOUR STAGS.</span><span class="placeholder-tag">SAMPLE ART</span></div><div class="flyer-description"><span>${safe(item.kind)}</span><p>${safe(item.caption)}</p><b>VIEW FLYER <i>↗</i></b></div>`,
      () => openDetail(item, 'GAME DAY PROMOTION'));
    flyers.append(card);
  });

  document.querySelectorAll('.dialog-close,.dialog-done').forEach(el => el.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  const menuButton = $('.menu-toggle');
  const nav = $('#primary-nav');
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Open navigation');
  }));

  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); }
  }), {threshold:.08});
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
})();
