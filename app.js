(() => {
  'use strict';
  const uk = document.documentElement.lang === 'uk';
  const t = (en, ua) => uk ? ua : en;
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const steps = all('.step');
  const key = 'xbox1708-guide-v1'; // Preserve existing progress on update.
  let state = {done: {}, collapse: true, theme: 'dark', everCompleted: false};
  try { state = {...state, ...JSON.parse(localStorage.getItem(key) || '{}')}; } catch {}
  if (!state.done || typeof state.done !== 'object') state.done = {};
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} };
  const completed = s => !!state.done[s.id];
  const fold = (s, closed, instant = false) => {
    if (instant) s.classList.add('instant-fold');
    s.classList.toggle('closed', closed);
    s.querySelector('.toggle').setAttribute('aria-expanded', String(!closed));
    s.querySelector('.fold').inert = closed;
    if (instant) {
      // Commit the final layout before scrolling to the next heading.
      void s.offsetHeight;
      requestAnimationFrame(() => s.classList.remove('instant-fold'));
    }
  };
  function render() {
    const n = steps.filter(completed).length;
    if (n === steps.length) state.everCompleted = true;
    steps.forEach(s => {
      const done = completed(s);
      s.classList.toggle('done', done);
      s.querySelector('input[data-step]').checked = done;
      s.querySelector('.status').textContent = done ? '✓' : '';
      $(`[data-nav="${s.id}"]`).classList.toggle('done', done);
    });
    const percent = Math.round(n / steps.length * 100);
    $('#count').textContent = t(`${n} of ${steps.length} steps completed`, `${n} з ${steps.length} етапів виконано`);
    $('#percent').textContent = percent + '%';
    $('#bar').style.width = percent + '%';
    $('.track').setAttribute('aria-valuenow', percent);
    $('#calibration-shortcut').hidden = !state.everCompleted;
    $('#repeat').hidden = !state.everCompleted;
    all('.repeat-note').forEach(note => note.hidden = !state.everCompleted);
    save();
  }
  function goTo(s, instant = false) {
    if (!s) return;
    fold(s, false, instant);
    s.scrollIntoView({block: 'start', behavior: instant ? 'instant' : 'auto'});
  }
  function jump() {
    const s = steps.find(s => '#' + s.id === location.hash);
    if (s) goTo(s, true);
  }
  steps.forEach((s, i) => {
    fold(s, state.collapse && completed(s), true);
    s.querySelector('.toggle').onclick = () => fold(s, !s.classList.contains('closed'));
    s.querySelector('input[data-step]').onchange = e => {
      const checked = e.target.checked;
      state.done[s.id] = checked;
      render();
      if (checked && state.collapse) {
        const next = steps.slice(i + 1).find(s => !completed(s)) || steps.slice(0, i).find(s => !completed(s));
        // A large collapsing card otherwise moves the next step above the viewport.
        // Collapse and reposition in the same layout pass, without a long smooth scroll.
        fold(s, true, true);
        if (next) {
          goTo(next, true);
          next.querySelector('.toggle').focus({preventScroll: true});
        } else {
          $('#firmware-note').scrollIntoView({block: 'start', behavior: 'instant'});
        }
      }
    };
  });
  $('#collapse').checked = state.collapse;
  $('#collapse').onchange = e => {
    state.collapse = e.target.checked;
    steps.forEach(s => fold(s, state.collapse && completed(s), true));
    render();
  };
  $('#reset').onclick = () => {
    if (confirm(t('Reset all progress and hide the calibration shortcut?', 'Скинути весь прогрес і сховати швидкий перехід до калібрування?'))) {
      state.done = {};
      state.everCompleted = false;
      steps.forEach(s => fold(s, false, true));
      render();
      goTo(steps[0], true);
    }
  };
  $('#repeat').onclick = () => {
    if (!state.everCompleted) return;
    for (const id of ['calibration', 'restore-driver']) {
      delete state.done[id];
      fold(document.getElementById(id), false, true);
    }
    render();
    location.hash = 'calibration';
    jump();
  };
  document.documentElement.dataset.theme = state.theme;
  $('#theme').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    save();
  };
  $('#language').onclick = e => {
    e.preventDefault();
    location.href = e.currentTarget.getAttribute('href') + location.hash;
  };
  window.addEventListener('hashchange', jump);
  all('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const s = steps.find(s => '#' + s.id === a.hash);
    if (s) {
      e.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, '', a.hash);
      goTo(s, true);
    }
  }));
  all('pre').forEach(pre => {
    const command = pre.textContent.trim();
    const field = document.createElement('div');
    field.className = 'command-field';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-command';
    const copyLabel = t('Copy command', 'Копіювати команду');
    const copyIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
    const checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
    const status = document.createElement('span');
    status.className = 'copy-status';
    status.setAttribute('role', 'status');
    let timer;
    const reset = () => {
      b.innerHTML = copyIcon;
      b.title = copyLabel;
      b.setAttribute('aria-label', copyLabel);
      b.classList.remove('copied');
      status.textContent = '';
    };
    reset();
    b.onclick = async () => {
      clearTimeout(timer);
      reset();
      let copied = false;
      try { await navigator.clipboard.writeText(command); copied = true; } catch {
        // Fallback for local file:// previews and restricted browsers.
        const range = document.createRange();
        range.selectNodeContents(pre.querySelector('code') || pre);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try { copied = document.execCommand('copy'); } catch {}
        if (copied) selection.removeAllRanges();
      }
      if (copied) {
        b.innerHTML = checkIcon;
        b.classList.add('copied');
        b.title = status.textContent = t('Copied!', 'Скопійовано!');
      } else {
        b.title = status.textContent = t('Command selected — press Ctrl+C', 'Команду виділено — натисніть Ctrl+C');
      }
      timer = setTimeout(reset, 1800);
    };
    pre.before(field);
    field.append(pre, b, status);
  });
  const info = $('#intro-info');
  const popup = $('#intro-popup');
  const showInfo = open => {
    popup.hidden = !open;
    info.setAttribute('aria-expanded', String(open));
  };
  info.addEventListener('click', () => showInfo(popup.hidden));
  document.addEventListener('click', e => {
    if (!popup.hidden && !info.contains(e.target) && !popup.contains(e.target)) showInfo(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !popup.hidden) { showInfo(false); info.focus(); }
  });
  all('.video-frame iframe').forEach(frame => {
    const details = frame.closest('details');
    const load = () => {
      if (details.open && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
    };
    details.addEventListener('toggle', load);
    load();
  });
  const viewer = $('#viewer');
  all('article img, .hero-result img').forEach(img => {
    const hero = img.closest('.hero-result');
    if (!hero) img.loading = 'lazy';
    img.tabIndex = 0;
    const open = () => {
      viewer.querySelector('img').src = img.src;
      viewer.querySelector('img').alt = img.alt;
      viewer.showModal();
    };
    img.onclick = open;
    img.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    const loaded = () => {
      if (hero) {
        img.hidden = false;
        hero.querySelector('.hero-placeholder').hidden = true;
      }
    };
    const missing = () => {
      if (hero) {
        img.hidden = true;
        hero.querySelector('.hero-placeholder').hidden = false;
        return;
      }
      const p = document.createElement('p');
      p.className = 'missing';
      p.textContent = t('Screenshot not added: ', 'Скріншот ще не додано: ') + decodeURIComponent(img.getAttribute('src'));
      img.replaceWith(p);
    };
    img.addEventListener('load', loaded);
    img.addEventListener('error', missing);
    if (img.complete) img.naturalWidth ? loaded() : missing();
  });
  $('#close').onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  render();
  if (location.hash) requestAnimationFrame(jump);
})();
