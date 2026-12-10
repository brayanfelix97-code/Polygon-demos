/* FOLIO 2.0 Interactive Digital Creator Store Engine */
(function () {
  const PRODUCTS = {
    presets: { id: 'presets', title: 'Mediterranean Film LUT & Preset Pack', price: 3900, comm: 9900, fmt: '.XMP · .DNG · .CUBE', size: '185 MB · v3.2', img: 'folio-demo-images/preset-after.jpg', desc: '18 Kodak Portra & Cinestill-inspired Lightroom Desktop, Mobile & Premiere Pro presets with 1-click skin tone balance.' },
    handbook: { id: 'handbook', title: 'The Independent Brand Playbook (eBook)', price: 4900, comm: 12900, fmt: '.PDF · .EPUB · .FIG', size: '164 Pages · v2.4', img: 'folio-demo-images/ebook-mockup.jpg', desc: '164-page visual systems handbook covering typography, pricing psychology, landing page architecture & launch checklists.' },
    notion: { id: 'notion', title: 'Creator Studio OS — Notion System', price: 5900, comm: 14900, fmt: '.NOTION · VIDEO GUIDE', size: '14 Modules · v4.0', img: 'folio-demo-images/notion-system.jpg', desc: 'All-in-one content calendar, client CRM, sponsorship pipeline, digital product tracker & finance dashboard.' }
  };
  window.FOLIO_PRODUCTS = PRODUCTS;

  const state = {
    bag: JSON.parse(localStorage.getItem('folio_bag') || '[]'),
    wish: JSON.parse(localStorage.getItem('folio_wish') || '["presets"]'),
    license: 'personal'
  };
  const fmt = (c) => '$' + (c / 100).toFixed(2);
  const save = () => {
    localStorage.setItem('folio_bag', JSON.stringify(state.bag));
    localStorage.setItem('folio_wish', JSON.stringify(state.wish));
  };

  const bagDrawer = document.getElementById('FBagDrawer');
  const wishDrawer = document.getElementById('FWishDrawer');
  const peekModal = document.getElementById('FPeekModal');
  const openEl = (el) => { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } };
  const closeEl = (el) => { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } };

  function renderBag() {
    const count = state.bag.length;
    const raw = state.bag.reduce((s, i) => s + i.price, 0);
    const hasBundle = count >= 2;
    const total = hasBundle ? Math.round(raw * 0.75) : raw;
    document.querySelectorAll('[data-fbag-count]').forEach((e) => (e.textContent = count));
    const sub = document.getElementById('FBagSub');
    const txt = document.getElementById('FProgTxt');
    const fill = document.getElementById('FProgFill');
    const list = document.getElementById('FBagItems');
    if (sub) sub.textContent = hasBundle ? `${fmt(total)} (25% Bundle Off!)` : fmt(total);
    if (txt && fill) {
      if (hasBundle) {
        txt.innerHTML = '✓ <strong>25% Multi-Product Bundle Discount</strong> Applied Automatically!';
        fill.style.setProperty('--p', '1');
      } else if (count === 1) {
        txt.innerHTML = 'Add <strong>1 more digital product</strong> to unlock <strong>25% OFF</strong> your cart';
        fill.style.setProperty('--p', '0.5');
      } else {
        txt.innerHTML = 'Bundle any <strong>2+ digital products</strong> to unlock <strong>25% OFF</strong> instantly';
        fill.style.setProperty('--p', '0');
      }
    }
    if (!list) return;
    if (!count) {
      list.innerHTML = '<p style="text-align:center;color:var(--f-muted);padding:34px 0;">Your download cart is empty.</p>';
      return;
    }
    list.innerHTML = state.bag.map((it, idx) => `
      <div class="f-citem">
        <img src="${it.img}" alt="${it.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:4px;">
          <strong style="font-family:var(--f-font-display);font-size:15.5px;line-height:1.2;">${it.title}</strong>
          <span class="f-mono" style="font-size:11px;color:var(--f-muted);">${it.variant}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
            <strong>${fmt(it.price)}</strong>
            <button type="button" data-frem="${idx}" style="background:none;border:none;font-size:11.5px;color:var(--f-muted);text-decoration:underline;cursor:pointer;">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderWish() {
    document.querySelectorAll('[data-fwish-count]').forEach((e) => (e.textContent = state.wish.length));
    document.querySelectorAll('[data-fwish-toggle]').forEach((b) => {
      const saved = state.wish.includes(b.dataset.fwishToggle);
      b.classList.toggle('is-saved', saved);
      b.textContent = saved ? '★' : '☆';
    });
    const list = document.getElementById('FWishItems');
    if (!list) return;
    list.innerHTML = state.wish.length ? state.wish.map((id) => {
      const p = PRODUCTS[id];
      if (!p) return '';
      return `<div class="f-citem"><img src="${p.img}" alt="${p.title}"><div style="flex:1;display:flex;flex-direction:column;gap:6px;"><strong style="font-family:var(--f-font-display);font-size:15.5px;">${p.title}</strong><span class="f-mono" style="font-size:12px;">${fmt(p.price)}</span><button type="button" class="f-btn f-btn--pri" style="min-height:34px;padding:0 12px;font-size:12px;" data-fadd-id="${p.id}">Add Instant Download</button></div></div>`;
    }).join('') : '<p style="text-align:center;color:var(--f-muted);padding:34px 0;">No saved assets yet.</p>';
  }

  function addBag(item) {
    if (!state.bag.find((x) => x.title === item.title && x.variant === item.variant)) {
      state.bag.push(item);
    }
    save(); renderBag(); openEl(bagDrawer);
  }
  window.FOLIO_ADD = addBag;

  // Interactive Lightroom Preset Before / After Slider + Auto-Demo Peek on First View
  const baRange = document.getElementById('FBaRange');
  const baBefore = document.getElementById('FBaBefore');
  const baLine = document.getElementById('FBaLine');
  const baKnob = document.getElementById('FBaKnob');
  if (baRange && baBefore && baLine && baKnob) {
    let userTouched = false;
    const upd = (v) => {
      const pct = Math.min(94, Math.max(6, Number(v)));
      baBefore.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      baLine.style.left = pct + '%';
      baKnob.style.left = pct + '%';
    };
    baRange.addEventListener('pointerdown', () => { userTouched = true; });
    baRange.addEventListener('input', (e) => { userTouched = true; upd(e.target.value); });
    upd(baRange.value);

    const labSec = document.getElementById('preset-lab');
    if (labSec && 'IntersectionObserver' in window) {
      let peeked = false;
      const baIo = new IntersectionObserver((entries) => {
        if (!peeked && entries[0].isIntersecting) {
          peeked = true;
          baIo.disconnect();
          const anim = (a, b, dur) => new Promise((res) => {
            const t0 = performance.now();
            const step = (now) => {
              if (userTouched) return res();
              const p = Math.min(1, (now - t0) / dur);
              const e = -(Math.cos(Math.PI * p) - 1) / 2;
              const v = Math.round(a + (b - a) * e);
              baRange.value = String(v);
              upd(v);
              if (p < 1) requestAnimationFrame(step); else res();
            };
            requestAnimationFrame(step);
          });
          anim(50, 22, 850).then(() => anim(22, 76, 1100)).then(() => anim(76, 50, 750));
        }
      }, { threshold: 0.35 });
      baIo.observe(labSec);
    }
  }

  // 3D Swiss Perspective Card Tilt on Desktop Pointer
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.f-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -5.5;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 5.5;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    const vaultEl = document.querySelector('.f-vault');
    vaultEl?.addEventListener('pointermove', (e) => {
      const r = vaultEl.getBoundingClientRect();
      vaultEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      vaultEl.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  }

  // Swiss Mechanical Scroll-Reveal Observer
  const snapEls = document.querySelectorAll('[data-fsnap]');
  if (snapEls.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-freveal');
    const fio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); fio.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
    snapEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) el.classList.add('is-in');
      else fio.observe(el);
    });
  }

  // Preset License Switcher on Homepage
  const labBtn = document.getElementById('FLabAddBtn');
  if (labBtn) {
    document.querySelectorAll('[data-flic]').forEach((b) => b.addEventListener('click', () => {
      state.license = b.dataset.flic;
      document.querySelectorAll('[data-flic]').forEach((x) => x.classList.toggle('is-active', x === b));
      const p = state.license === 'commercial' ? PRODUCTS.presets.comm : PRODUCTS.presets.price;
      labBtn.textContent = `Download Preset Pack — ${fmt(p)}`;
      labBtn.classList.remove('is-flip');
      void labBtn.offsetWidth;
      labBtn.classList.add('is-flip');
    }));
    labBtn.addEventListener('click', () => {
      const isComm = state.license === 'commercial';
      addBag({
        title: PRODUCTS.presets.title,
        variant: isComm ? 'Commercial Studio License · .XMP/.DNG/.CUBE' : 'Personal Creator License · .XMP/.DNG/.CUBE',
        price: isComm ? PRODUCTS.presets.comm : PRODUCTS.presets.price,
        img: PRODUCTS.presets.img
      });
    });
  }

  // 4 Studio Palettes + Custom Font Upload
  const PALS = {
    cobalt: { bg: '#ffffff', surf: '#f2f4f8', card: '#ffffff', ink: '#0e1116', muted: '#525c6e', acc: '#1747ff', accInk: '#ffffff' },
    paper: { bg: '#faf8f4', surf: '#efeae0', card: '#ffffff', ink: '#181613', muted: '#605a51', acc: '#d44c2e', accInk: '#ffffff' },
    obsidian: { bg: '#0c0e13', surf: '#151923', card: '#12151e', ink: '#f2f4f8', muted: '#9aa4b8', acc: '#4d7cff', accInk: '#ffffff' },
    acid: { bg: '#ffffff', surf: '#f3f5f0', card: '#ffffff', ink: '#0d120c', muted: '#525e50', acc: '#0f7a3c', accInk: '#ffffff' }
  };
  document.getElementById('FStudioBtn')?.addEventListener('click', () => {
    document.getElementById('FStudioPanel')?.classList.toggle('is-open');
  });
  document.querySelectorAll('[data-fpal]').forEach((b) => b.addEventListener('click', () => {
    const p = PALS[b.dataset.fpal];
    if (!p) return;
    document.querySelectorAll('[data-fpal]').forEach((x) => x.classList.toggle('is-active', x === b));
    const r = document.documentElement.style;
    r.setProperty('--f-bg', p.bg);
    r.setProperty('--f-surf', p.surf);
    r.setProperty('--f-card', p.card);
    r.setProperty('--f-ink', p.ink);
    r.setProperty('--f-muted', p.muted);
    r.setProperty('--f-accent', p.acc);
    r.setProperty('--f-accent-ink', p.accInk);
  }));
  document.getElementById('FFontUpload')?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const face = new FontFace('FolioCustomFont', `url(${URL.createObjectURL(f)})`);
    face.load().then((l) => { document.fonts.add(l); document.documentElement.style.setProperty('--f-font-display', `'FolioCustomFont', sans-serif`); });
  });

  // Delegated handlers
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-fbag-open]')) openEl(bagDrawer);
    if (e.target.closest('[data-fbag-close]')) closeEl(bagDrawer);
    if (e.target.closest('[data-fwish-open]')) openEl(wishDrawer);
    if (e.target.closest('[data-fwish-close]')) closeEl(wishDrawer);
    if (e.target.closest('[data-fpeek-open]')) openEl(peekModal);
    if (e.target.closest('[data-fpeek-close]')) closeEl(peekModal);

    const rem = e.target.closest('[data-frem]');
    if (rem) { state.bag.splice(Number(rem.dataset.frem), 1); save(); renderBag(); }

    const wb = e.target.closest('[data-fwish-toggle]');
    if (wb) {
      const id = wb.dataset.fwishToggle;
      if (state.wish.includes(id)) state.wish = state.wish.filter((x) => x !== id);
      else state.wish.push(id);
      save(); renderWish();
    }
    const ab = e.target.closest('[data-fadd-id]');
    if (ab) {
      const p = PRODUCTS[ab.dataset.faddId];
      if (p) { closeEl(wishDrawer); addBag({ title: p.title, variant: `Personal License · ${p.fmt}`, price: p.price, img: p.img }); }
    }
    if (e.target.closest('[data-fvault-add]')) {
      addBag({ title: 'All-Access Creator Vault (All 3 Products)', variant: 'Commercial Rights · Lifetime Updates', price: 9900, img: 'folio-demo-images/hero.jpg' });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeEl(bagDrawer); closeEl(wishDrawer); closeEl(peekModal); }
  });

  renderBag();
  renderWish();
})();
