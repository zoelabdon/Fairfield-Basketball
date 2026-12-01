const content = window.portfolioContent;
const socialGrid = document.querySelector('#social-grid');
content.social.forEach((item, i) => {
  const card = document.createElement('article'); card.className = 'social-card reveal';
  card.innerHTML = `<div class="social-art" style="--photo:url('${item.photo}')"><div class="social-top"><span>${item.type}</span><span>F / ${String(i + 1).padStart(2, '0')}</span></div><div class="social-title">${item.title}</div><div class="social-foot">BE PART OF THE STAGS · FAIRFIELD</div></div><div class="social-copy"><h3>${item.name}</h3><p>${item.label} · ${item.caption}</p></div>`;
  socialGrid.append(card);
});
const storyList = document.querySelector('#story-list');
content.stories.forEach((item, i) => {
  const row = document.createElement('article'); row.className = 'story-row reveal';
  row.innerHTML = `<div class="story-number">0${i + 1}</div><div class="story-image" role="img" aria-label="Replaceable editorial basketball image" style="background-image:url('${item.image}')"></div><div class="story-main"><div class="story-meta">${item.category} · [PUBLICATION DATE]</div><h3>${item.title}</h3><p>${item.summary}</p></div><div class="story-purpose"><b>PR PURPOSE / AUDIENCE</b>${item.purpose}</div><span class="story-arrow">↗</span>`;
  storyList.append(row);
});
const flyerGrid = document.querySelector('#flyer-grid');
content.flyers.forEach((item, i) => {
  const card = document.createElement('article'); card.className = 'flyer-card reveal';
  card.innerHTML = `<div class="flyer-art" style="--photo:url('${item.image}')"><span class="poster-meta">FAIRFIELD BASKETBALL · ${String(i + 1).padStart(2, '0')}</span><h3>${item.title}</h3><span class="poster-info">${item.details}</span></div><div class="flyer-desc"><h4>${item.label}</h4><p>${item.caption}</p><span class="flyer-purpose">${item.purpose}</span></div>`;
  flyerGrid.append(card);
});
document.querySelector('#year').textContent = new Date().getFullYear();
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); }));
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
