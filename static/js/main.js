(() => {
  // ---------- Video gallery: one stage player, tab-switched thumbnail lists ----------
  const stage = document.querySelector('#demos .stage');
  const slot = stage && stage.querySelector('.yt-slot');
  const tagEl = stage && stage.querySelector('.clip-tag');
  const titleEl = stage && stage.querySelector('.stage-title');
  const tabs = [...document.querySelectorAll('.seg-tab')];
  const groups = [...document.querySelectorAll('.thumb-group')];

  const ytURL = (id, autoplay) =>
    `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&loop=1&playlist=${id}` +
    (autoplay ? '&autoplay=1&mute=1' : '');

  const show = (btn, autoplay) => {
    document.querySelectorAll('.thumb').forEach(b => b.classList.toggle('active', b === btn));
    tagEl.textContent = btn.dataset.tag;
    titleEl.textContent = btn.dataset.title;
    slot.innerHTML = `<iframe src="${ytURL(btn.dataset.yt, autoplay)}" title="${btn.dataset.title}" ` +
      'allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>';
  };

  if (stage) {
    document.querySelectorAll('.thumb').forEach(btn => btn.addEventListener('click', () => show(btn, true)));

    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      const group = document.getElementById(tab.getAttribute('aria-controls'));
      show(group.querySelector('.thumb'), false);
    }));

    show(groups.find(g => !g.hidden).querySelector('.thumb'), false);
  }

  // ---------- Click-to-zoom figures ----------
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox.querySelector('img');
  const close = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lbImg.removeAttribute('src');
  };
  document.querySelectorAll('.zoomable').forEach(fig => {
    const img = fig.querySelector('img');
    if (!img) return;
    const open = () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    };
    fig.addEventListener('click', open);
    fig.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // ---------- Copy BibTeX ----------
  const copyBtn = document.getElementById('copyBib');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const old = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(document.getElementById('bib').innerText);
        copyBtn.textContent = 'Copied!';
      } catch (_) {
        copyBtn.textContent = 'Select & copy';
      }
      setTimeout(() => { copyBtn.textContent = old; }, 1500);
    });
  }
})();
