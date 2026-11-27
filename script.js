"use strict";
const START = Date.parse("2025-12-18T00:00:00-03:00");
const DAY = 86400000;
const $ = id => document.getElementById(id);
function timeState(now) {
  const year = Number(
    new Intl.DateTimeFormat("en", {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
    }).format(now),
  );
  let next = Date.parse(`${year}-12-18T00:00:00-03:00`);
  const anniversaryToday = now >= next && now < next + DAY;
  if (now >= next + DAY) next = Date.parse(`${year + 1}-12-18T00:00:00-03:00`);
  const nextYear = Number(
    new Intl.DateTimeFormat("en", {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
    }).format(next),
  );
  const previous = Date.parse(`${nextYear - 1}-12-18T00:00:00-03:00`);
  return {
    elapsed: Math.max(0, now - START),
    remaining: Math.max(0, Math.ceil((next - now) / DAY)),
    years: nextYear - 2025,
    anniversaryToday,
    progress: Math.min(1, Math.max(0, (now - previous) / (next - previous))),
  };
}
function tick() {
  const t = timeState(Date.now());
  $("days").textContent = Math.floor(t.elapsed / DAY).toLocaleString("pt-BR");
  const hours = Math.floor(t.elapsed / 3600000) % 24,
    minutes = Math.floor(t.elapsed / 60000) % 60,
    seconds = Math.floor(t.elapsed / 1000) % 60;
  $("clock").textContent =
    `${String(hours).padStart(2, "0")}h · ${String(minutes).padStart(2, "0")}m · ${String(seconds).padStart(2, "0")}s`;
  $("anniversary-label").textContent =
    t.years === 1
      ? "Nosso primeiro ano"
      : `Nosso aniversário de ${t.years} anos`;
  $("countdown").textContent = t.anniversaryToday
    ? "É hoje! ♡"
    : `Falta${t.remaining === 1 ? "" : "m"} ${t.remaining} dia${t.remaining === 1 ? "" : "s"}`;
  $("anniversary-note").textContent = t.anniversaryToday
    ? "Mais um capítulo da nossa história."
    : "18 de dezembro. Nosso dia.";
  $("year-progress").max = 1;
  $("year-progress").value = t.progress;
}

function readArray(key) {
  try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; }
}
function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { $('notice').textContent = 'Não foi possível salvar no navegador. As alterações duram só nesta visita.'; return false; }
}
let saved = readArray('gf-quotes').filter(id => quotes.some(q => q.id === id));
let excluded = new Set(readArray('gf-excluded-quotes').filter(id => quotes.some(q => q.id === id)));
let current = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let quotePaused = paused;
let hover = false;
let focusWithin = false;
let carouselVisible = false;
let carouselTimer;
function activeQuotes() { return quotes.filter(q => !excluded.has(q.id)); }
function currentQuote() { return activeQuotes()[current]; }
function linkToSource(anchor, q) {
  anchor.href = q.source;
  anchor.textContent = q.author === 'Gabriel' ? 'Ler a carta' : 'Ler na obra';
  if (!q.source.startsWith('#')) { anchor.target = '_blank'; anchor.rel = 'noopener noreferrer'; }
  else { anchor.removeAttribute('target'); anchor.removeAttribute('rel'); }
}
function showQuote() {
  const active = activeQuotes();
  current = active.length ? (current + active.length) % active.length : 0;
  const q = currentQuote();
  $('quote-position').textContent = active.length ? `${current + 1} / ${active.length}` : '0 / 0';
  const nextText = q ? q.text : 'Todas as frases foram retiradas. Escolha algumas na lista abaixo.';
  if ($('quote').textContent !== nextText) {
    $('quote').textContent = nextText;
    $('quote').classList.remove('quote-enter');
    if (!paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void $('quote').offsetWidth;
      $('quote').classList.add('quote-enter');
    }
  }
  $('author').textContent = q ? `${q.author} · ${q.work}` : '';
  $('quote-note').textContent = q ? q.note : '';
  $('source').hidden = !q;
  if (q) linkToSource($('source'), q);
  $('save').disabled = !q;
  $('previous').disabled = $('shuffle').disabled = active.length < 2;
  const exists = q && saved.includes(q.id);
  $('save').textContent = exists ? 'Frase guardada' : 'Guardar frase';
  $('save').setAttribute('aria-pressed', String(!!exists));
}
function updateTimer() {
  clearTimeout(carouselTimer);
  $('quote-pause').textContent = quotePaused || paused ? 'Continuar carrossel' : 'Pausar carrossel';
  $('quote-pause').setAttribute('aria-pressed', String(quotePaused || paused));
  if (quotePaused || paused || hover || focusWithin || document.hidden || !carouselVisible || activeQuotes().length < 2) return;
  const words = currentQuote().text.split(/\s+/).length;
  carouselTimer = setTimeout(() => { current++; showQuote(); updateTimer(); }, Math.max(10000, words * 350));
}
function changeQuote(step) { current += step; showQuote(); updateTimer(); }
$('previous').addEventListener('click', () => changeQuote(-1));
$('shuffle').addEventListener('click', () => changeQuote(1));
$('quote-pause').addEventListener('click', () => {
  if (paused) { paused = false; motion(); quotePaused = false; }
  else quotePaused = !quotePaused;
  updateTimer();
});
$('carousel').addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hover = true; updateTimer(); } });
$('carousel').addEventListener('pointerleave', () => { hover = false; updateTimer(); });
$('carousel').addEventListener('focusin', () => { focusWithin = true; updateTimer(); });
$('carousel').addEventListener('focusout', event => { focusWithin = $('carousel').contains(event.relatedTarget); updateTimer(); });
document.addEventListener('visibilitychange', updateTimer);
new IntersectionObserver(entries => { carouselVisible = entries[0].isIntersecting; updateTimer(); }, {threshold: .2}).observe($('carousel'));
function renderSaved() {
  $('saved-count').textContent = `(${saved.length})`;
  $('favorites').replaceChildren();
  saved.forEach(id => {
    const q = quotes.find(q => q.id === id), item = document.createElement('article');
    item.className = 'favorite';
    const p = document.createElement('p'); p.textContent = q.text;
    const author = document.createElement('p'); author.textContent = q.author;
    const a = document.createElement('a'); linkToSource(a, q);
    item.append(p, author, a); $('favorites').append(item);
  });
}
$('save').addEventListener('click', () => {
  const q = currentQuote(); if (!q) return;
  saved = saved.includes(q.id) ? saved.filter(id => id !== q.id) : [...saved, q.id];
  persist('gf-quotes', saved); showQuote(); renderSaved();
});
function renderReview() {
  const search = $('quote-search').value.toLocaleLowerCase('pt-BR');
  const author = $('author-filter').value;
  const visible = quotes.filter(q => (!author || q.author === author) && `${q.text} ${q.author} ${q.work}`.toLocaleLowerCase('pt-BR').includes(search));
  $('quote-list').replaceChildren();
  $('review-count').textContent = `${visible.length} de ${quotes.length} frases · ${activeQuotes().length} no carrossel`;
  visible.forEach(q => {
    const article = document.createElement('article'); article.className = 'review-quote';
    const label = document.createElement('label');
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = !excluded.has(q.id); checkbox.dataset.quote = q.id;
    const text = document.createElement('span'); text.textContent = q.text;
    label.append(checkbox, text);
    checkbox.addEventListener('change', () => {
      const previousId = currentQuote()?.id;
      checkbox.checked ? excluded.delete(q.id) : excluded.add(q.id);
      persist('gf-excluded-quotes', [...excluded]);
      current = Math.max(0, activeQuotes().findIndex(q => q.id === previousId));
      showQuote(); updateTimer();
      $('review-count').textContent = `${visible.length} de ${quotes.length} frases · ${activeQuotes().length} no carrossel`;
    });
    const credit = document.createElement('p'); credit.textContent = `${q.author} · ${q.work}`;
    const note = document.createElement('p'); note.className = 'local-note'; note.textContent = q.note;
    const source = document.createElement('a'); linkToSource(source, q);
    article.append(label, credit, note, source);
    if (q.author !== 'Gabriel') { const original = document.createElement('details'); const summary = document.createElement('summary'); summary.textContent = 'Texto de referência em inglês'; const p = document.createElement('p'); p.textContent = q.original; original.append(summary,p); article.append(original); }
    $('quote-list').append(article);
  });
}
$('quote-search').addEventListener('input', renderReview);
$('author-filter').addEventListener('change', renderReview);
$('review-link').addEventListener('click', () => { $('revisao').open = true; quotePaused = true; updateTimer(); });
$('revisao').addEventListener('toggle', () => { if ($('revisao').open) { quotePaused = true; updateTimer(); } });
$('export-quotes').addEventListener('click', () => {
  const content = quotes.map(q => ({...q,selected: !excluded.has(q.id)}));
  const url = URL.createObjectURL(new Blob([JSON.stringify(content,null,2)], {type:'application/json'}));
  const a = document.createElement('a'); a.href = url; a.download = 'selecao-de-frases.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
});
function openHash() {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target?.tagName === 'DETAILS') { target.open = true; target.scrollIntoView({block:'start'}); }
}
window.addEventListener('hashchange', openHash);
document.addEventListener('click', event => {
  const a = event.target.closest('a[href^="#"]');
  if (!a) return;
  const target = document.getElementById(a.getAttribute('href').slice(1));
  if (target?.tagName === 'DETAILS') target.open = true;
});
function bindPlayer(buttonId, containerId, src, title, openText) {
  $(buttonId).addEventListener('click', () => {
    const open = $(containerId).hidden;
    $(containerId).hidden = !open;
    $(buttonId).setAttribute('aria-expanded', String(open));
    $(buttonId).textContent = open ? 'Fechar player' : openText;
    if (open) {
      const frame = document.createElement('iframe'); frame.title = title; frame.src = src;
      frame.allow = 'encrypted-media; fullscreen; picture-in-picture';
      $(containerId).replaceChildren(frame);
    } else $(containerId).replaceChildren();
  });
}
bindPlayer('our-song','song-player','https://open.spotify.com/embed/track/4iYvo1lywiLYPUxP8MN34g?theme=0','Portugal 2 — Ananda e Kawe','Ouvir');
bindPlayer('playlist','player','https://open.spotify.com/embed/playlist/2uUZq59pVdQdh50cGKh8oS?theme=0','Playlist no Spotify','Abrir playlist');
function motion() {
  document.body.classList.toggle('paused', paused);
  document.dispatchEvent(new Event('motionchange'));
  $('motion').setAttribute('aria-pressed', String(paused));
  $('motion').textContent = paused ? 'Continuar movimento' : 'Pausar movimento';
  updateTimer();
}
$('motion').addEventListener('click', () => { paused = !paused; motion(); });
let films = readArray('gf-films').filter(f => f && typeof f.title === 'string' && typeof f.note === 'string').map(f => ({title:f.title.slice(0,100),note:f.note.slice(0,220)}));
function renderFilms() {
  document.querySelectorAll('.custom-film').forEach(el => el.remove());
  films.forEach((film, index) => {
    const article = document.createElement('article'); article.className = 'film custom-film';
    const label = document.createElement('span'); label.className = 'film-label'; label.textContent = 'Vimos juntos';
    const title = document.createElement('h3'); title.textContent = film.title;
    const p = document.createElement('p'); p.textContent = film.note;
    const remove = document.createElement('button'); remove.textContent = 'Remover'; remove.setAttribute('aria-label',`Remover ${film.title}`);
    remove.addEventListener('click', () => { films.splice(index,1); persist('gf-films',films); renderFilms(); });
    article.append(label,title,p,remove); $('film-list').append(article);
  });
}
$('film-form').addEventListener('submit', event => {
  event.preventDefault();
  const title = $('film-title').value.trim(), note = $('film-note').value.trim();
  if (!title) { $('film-title').setCustomValidity('Digite o nome do filme.'); $('film-title').reportValidity(); return; }
  films.push({title,note}); const stored = persist('gf-films',films); renderFilms(); $('film-form').reset();
  $('film-status').textContent = stored ? 'Filme adicionado neste navegador.' : 'Filme adicionado só para esta visita.';
});
$('film-title').addEventListener('input', () => $('film-title').setCustomValidity(''));
tick(); setInterval(tick,1000); showQuote(); renderSaved(); renderReview(); renderFilms(); motion(); openHash();

// Hand-picked suggestions. Saving a recommendation does not mark it as watched.
const discoveryCards = [...document.querySelectorAll('.discovery-card')];
let watchlist = new Set(readArray('gf-watchlist').filter(id => discoveryCards.some(card => card.dataset.film === id)));
let discoveryFilter = 'all';
let lastPick = '';
function filterDiscoveries() {
  let shown = 0;
  discoveryCards.forEach(card => {
    const selected = watchlist.has(card.dataset.film);
    const button = card.querySelector('[data-watch]');
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? 'Na nossa lista' : 'Quero ver';
    button.setAttribute('aria-label', `${selected ? 'Retirar da lista' : 'Quero ver'} ${card.querySelector('h3').textContent}`);
    card.hidden = !(discoveryFilter === 'all' || (discoveryFilter === 'saved' ? selected : card.dataset.tags.split(' ').includes(discoveryFilter)));
    if (!card.hidden) shown++;
  });
  $('watch-count').textContent = `(${watchlist.size})`;
  $('discovery-status').textContent = `${shown} ${shown === 1 ? 'sugestão' : 'sugestões'} ${discoveryFilter === 'saved' ? 'na sua lista' : 'para vocês'}.`;
  $('discovery-empty').hidden = shown > 0;
  $('pick-film').disabled = shown === 0;
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  discoveryFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b === button)));
  filterDiscoveries();
}));
document.querySelectorAll('[data-watch]').forEach(button => button.addEventListener('click', () => {
  const id = button.dataset.watch;
  watchlist.has(id) ? watchlist.delete(id) : watchlist.add(id);
  persist('gf-watchlist',[...watchlist]); filterDiscoveries();
  if (discoveryFilter === 'saved' && button.closest('article').hidden) document.querySelector('[data-filter="saved"]').focus();
}));
$('pick-film').addEventListener('click', () => {
  const available = discoveryCards.filter(card => !card.hidden);
  if (!available.length) return;
  const candidates = available.length > 1 ? available.filter(card => card.dataset.film !== lastPick) : available;
  const pick = candidates[Math.floor(Math.random()*candidates.length)];
  lastPick = pick.dataset.film;
  discoveryCards.forEach(card => card.classList.toggle('picked', card === pick));
  $('discovery-status').textContent = `Para hoje: ${pick.querySelector('h3').textContent}.`;
  pick.scrollIntoView({behavior: paused || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',block:'center'});
});
filterDiscoveries();

// Event-driven parallax; no perpetual JavaScript animation loop.
const sky = document.querySelector('.sky-scene');
const skyLayers = [...document.querySelectorAll('[data-depth]')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let pointerX = 0, pointerY = 0, skyFrame = 0;
function drawSky() {
  skyFrame = 0;
  if (paused || reducedMotion.matches || document.hidden) return;
  const range = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const scrollOffset = Math.max(0,Math.min(1,scrollY/range)) * 210;
  skyLayers.forEach(layer => {
    const depth = Number(layer.dataset.depth);
    layer.style.transform = `translate3d(${pointerX * depth}px, ${(pointerY - scrollOffset) * depth}px, 0)`;
  });
}
function requestSky() {
  sky.classList.toggle('still', paused || reducedMotion.matches || document.hidden);
  if (!skyFrame && !paused && !reducedMotion.matches && !document.hidden) skyFrame = requestAnimationFrame(drawSky);
}
window.addEventListener('scroll',requestSky,{passive:true});
window.addEventListener('resize',requestSky,{passive:true});
window.addEventListener('pointermove',event => {
  if (event.pointerType !== 'mouse' || paused || reducedMotion.matches) return;
  pointerX = (event.clientX / innerWidth - .5) * 36;
  pointerY = (event.clientY / innerHeight - .5) * 24;
  requestSky();
},{passive:true});
document.addEventListener('motionchange',requestSky);
document.addEventListener('visibilitychange',requestSky);
reducedMotion.addEventListener('change',() => { if (reducedMotion.matches) { paused = true; motion(); } requestSky(); });
requestSky();
