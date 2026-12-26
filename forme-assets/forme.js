/* FORMÉ ATHLETICS — Flagship Lululemon-Style Sports Storefront Engine */
(function () {
  const PRODUCTS = {
    aligntight: {
      id: 'aligntight', title: 'AirSculpt™ High-Rise Tight 25"', cat: 'Leggings', sub: 'Yoga & Pilates · Buttery Soft', price: 9800,
      img: 'forme-demo-images/reformer-2.jpg', altImg: 'forme-demo-images/beige-hold.jpg', badge: 'Bestseller',
      desc: 'Weightless, zero-front-seam high-rise tight knitted in our brushed AirSculpt™ fabric that feels like nothing at all.'
    },
    definezip: {
      id: 'definezip', title: 'DefineSculpt™ Cropped Zip Jacket', cat: 'Jackets', sub: 'Training & Casual · Contoured Fit', price: 11800,
      img: 'forme-demo-images/hero-run-road.jpg', altImg: 'forme-demo-images/reformer-2.jpg', badge: 'New',
      desc: 'Body-contouring zip-up track jacket with thumbholes, hidden zip pockets, and sweat-wicking four-way stretch.'
    },
    sprintset: {
      id: 'sprintset', title: 'FastPace™ High-Support Run Bra', cat: 'Bras & Tops', sub: 'Running & HIIT · High Support', price: 6800,
      img: 'forme-demo-images/hero-sprint.jpg', altImg: 'forme-demo-images/hero-track.jpg', badge: 'New',
      desc: 'Zero-bounce molded running bra engineered with breathable mesh panels and cushioned hook-and-eye clasp.'
    },
    holdmax: {
      id: 'holdmax', title: 'HoldMax™ Training Legging 28"', cat: 'Leggings', sub: 'Training & Sculpt · High Compression', price: 10800,
      img: 'forme-demo-images/pilates-reformer-adv.jpg', altImg: 'forme-demo-images/stretch-1.jpg', badge: 'Fast-Dry',
      desc: 'Sweat-wicking, squat-proof high-compression legging built to stay cool and locked in through heated workouts.'
    },
    trackshort: {
      id: 'trackshort', title: 'SwiftStride™ High-Rise Track Short 4"', cat: 'Shorts', sub: 'Running · Built-In Liner', price: 6800,
      img: 'forme-demo-images/hero-track.jpg', altImg: 'forme-demo-images/hero-sprint.jpg', badge: 'Run Essential',
      desc: 'Featherlight SwiftDry™ running short with split-hem mobility and bounce-free back gel zip pocket.'
    },
    studiotank: {
      id: 'studiotank', title: 'CloudRib™ Studio Tank Bra', cat: 'Bras & Tops', sub: 'Pilates & Lounge · Light Support', price: 5800,
      img: 'forme-demo-images/stretch-1.jpg', altImg: 'forme-demo-images/pilates-balance.jpg', badge: 'Soft Rib',
      desc: 'Micro-ribbed studio tank with built-in shelf bra and soft scoop neckline for mat flow to street.'
    },
    coastalset: {
      id: 'coastalset', title: 'AirSculpt™ Flow Tank', cat: 'Bras & Tops', sub: 'Yoga & Studio · Built-In Bra', price: 6400,
      img: 'forme-demo-images/pilates-balance.jpg', altImg: 'forme-demo-images/beige-mat.jpg', badge: 'New Color',
      desc: 'Breathable studio flow tank crafted in second-skin interlock for effortless studio layering.'
    },
    traintank: {
      id: 'traintank', title: 'SculptTech™ Racerback Training Tank', cat: 'Bras & Tops', sub: 'Training · Anti-Stink Silver Knit', price: 5800,
      img: 'forme-demo-images/hero-train.jpg', altImg: 'forme-demo-images/reformer-3.jpg', badge: 'Gym Favorite',
      desc: 'Seamless anti-chafe training racerback engineered for high-output conditioning and everyday gym sessions.'
    }
  };
  window.FORME_PRODUCTS = PRODUCTS;

  const state = {
    bag: JSON.parse(localStorage.getItem('forme_bag') || '[]'),
    wish: JSON.parse(localStorage.getItem('forme_wish') || '["aligntight"]'),
    slide: 0
  };
  const fmt = (c) => '$' + (c / 100).toFixed(0);
  const fmt2 = (c) => '$' + (c / 100).toFixed(2);
  const save = () => {
    localStorage.setItem('forme_bag', JSON.stringify(state.bag));
    localStorage.setItem('forme_wish', JSON.stringify(state.wish));
  };

  // Floating pill header scroll depth
  const hdr = document.getElementById('FmHeader') || document.querySelector('.fm-header');
  if (hdr) {
    const syncHdr = () => hdr.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', syncHdr, { passive: true });
    syncHdr();
  }

  // =========================================================================
  // AUTOMATIC HERO SLIDER (LIVE PROGRESS PILLS + RE-TRIGGERED REVEALS)
  // =========================================================================
  const slides = [...document.querySelectorAll('.fm-slide')];
  const dots = [...document.querySelectorAll('[data-fmslide-dot]')];
  let slideTimer = null;
  function goSlide(idx) {
    if (!slides.length) return;
    state.slide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => {
      if (i === state.slide) {
        s.classList.remove('is-active');
        void s.offsetWidth; // Reflow so text reveal & Ken Burns replay cleanly
        s.classList.add('is-active');
      } else {
        s.classList.remove('is-active');
      }
    });
    dots.forEach((d, i) => {
      d.classList.remove('is-active');
      if (i === state.slide) {
        void d.offsetWidth;
        d.classList.add('is-active');
      }
    });
  }
  function startAuto() {
    clearInterval(slideTimer);
    if (slides.length > 1) slideTimer = setInterval(() => goSlide(state.slide + 1), 5200);
  }
  document.querySelector('[data-fmslide-prev]')?.addEventListener('click', () => { goSlide(state.slide - 1); startAuto(); });
  document.querySelector('[data-fmslide-next]')?.addEventListener('click', () => { goSlide(state.slide + 1); startAuto(); });
  dots.forEach((d) => d.addEventListener('click', () => { goSlide(Number(d.dataset.fmslideDot)); startAuto(); }));
  if (slides.length) { goSlide(0); startAuto(); }

  // Staggered Scroll Reveal Observer
  const revEls = document.querySelectorAll('[data-fmreveal]');
  if (revEls.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-fmreveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.15) el.classList.add('is-in');
      else io.observe(el);
    });
  }

  // =========================================================================
  // INTERACTIVE MEGA MENU (WITH HOVER BRIDGE + INTENT CLOSE DELAY)
  // =========================================================================
  const mega = document.getElementById('FmMegaMenu');
  const navTriggers = document.querySelectorAll('[data-fmmega-open]');
  const headerEl = document.querySelector('.fm-header');
  let megaCloseTimer = null;
  const cancelMegaClose = () => { if (megaCloseTimer) { clearTimeout(megaCloseTimer); megaCloseTimer = null; } };
  const scheduleMegaClose = () => {
    cancelMegaClose();
    megaCloseTimer = setTimeout(() => {
      mega?.classList.remove('is-open');
      navTriggers.forEach((b) => b.classList.remove('is-active'));
    }, 150);
  };
  navTriggers.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      cancelMegaClose();
      navTriggers.forEach((b) => b.classList.toggle('is-active', b === btn));
      mega?.classList.add('is-open');
    });
    btn.addEventListener('click', () => {
      cancelMegaClose();
      const wasOpen = mega?.classList.contains('is-open') && btn.classList.contains('is-active');
      navTriggers.forEach((b) => b.classList.toggle('is-active', !wasOpen && b === btn));
      mega?.classList.toggle('is-open', !wasOpen);
    });
  });
  headerEl?.addEventListener('mouseenter', cancelMegaClose);
  mega?.addEventListener('mouseenter', cancelMegaClose);
  headerEl?.addEventListener('mouseleave', scheduleMegaClose);

  // =========================================================================
  // DRAWERS (BAG, WISHLIST, MOBILE MENU)
  // =========================================================================
  const bagDrawer = document.getElementById('FmBagDrawer');
  const wishDrawer = document.getElementById('FmWishDrawer');
  const mobDrawer = document.getElementById('FmMobDrawer');
  const openEl = (el) => { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } };
  const closeEl = (el) => { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } };

  function renderBag() {
    const count = state.bag.reduce((s, i) => s + i.qty, 0);
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    document.querySelectorAll('[data-fmbag-count]').forEach((e) => (e.textContent = count));
    const sub = document.getElementById('FmBagSub');
    const txt = document.getElementById('FmShipTxt');
    const fill = document.getElementById('FmShipFill');
    const list = document.getElementById('FmBagItems');
    if (sub) sub.textContent = fmt2(total);
    if (txt && fill) {
      const thresh = 15000;
      if (total >= thresh) {
        txt.innerHTML = '✓ <strong>Free Express Shipping &amp; Free Returns</strong> Unlocked';
        fill.style.setProperty('--p', '1');
      } else {
        txt.innerHTML = `Add <strong>${fmt2(thresh - total)}</strong> for Free Express Shipping`;
        fill.style.setProperty('--p', String(Math.min(1, total / thresh)));
      }
    }
    if (!list) return;
    if (!state.bag.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--fm-muted);padding:36px 0;">Your bag is empty.</p>';
      return;
    }
    list.innerHTML = state.bag.map((it, idx) => `
      <div class="fm-citem">
        <img src="${it.img}" alt="${it.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:4px;">
          <strong style="font-family:var(--fm-font-display);font-size:14.5px;">${it.title}</strong>
          <span style="font-size:12px;color:var(--fm-muted);">${it.variant}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
            <div class="fm-qty">
              <button type="button" data-fmqty="${idx}:-1">−</button>
              <span>${it.qty}</span>
              <button type="button" data-fmqty="${idx}:1">+</button>
            </div>
            <strong>${fmt2(it.price * it.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderWish() {
    document.querySelectorAll('[data-fmwish-count]').forEach((e) => (e.textContent = state.wish.length));
    document.querySelectorAll('[data-fmwish-toggle]').forEach((btn) => {
      const saved = state.wish.includes(btn.dataset.fmwishToggle);
      btn.classList.toggle('is-saved', saved);
      btn.textContent = saved ? '♥' : '♡';
    });
    const list = document.getElementById('FmWishItems');
    if (!list) return;
    if (!state.wish.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--fm-muted);padding:34px 0;">Save your favorite pieces for later.</p>';
      return;
    }
    list.innerHTML = state.wish.map((id) => {
      const p = PRODUCTS[id]; if (!p) return '';
      return `<div class="fm-citem">
        <img src="${p.img}" alt="${p.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
          <strong style="font-family:var(--fm-font-display);font-size:14.5px;">${p.title}</strong>
          <span style="font-size:13px;font-weight:700;">${fmt(p.price)}</span>
          <div style="display:flex;gap:8px;margin-top:auto;">
            <button type="button" class="fm-btn fm-btn--black" style="min-height:34px;padding:0 14px;font-size:11px;" data-fmadd-id="${p.id}">Add Size 4</button>
            <button type="button" class="fm-btn fm-btn--out" style="min-height:34px;padding:0 12px;font-size:11px;" data-fmwish-toggle="${p.id}">Remove</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  function addToBag(item) {
    const ex = state.bag.find((x) => x.title === item.title && x.variant === item.variant);
    if (ex) ex.qty += (item.qty || 1);
    else state.bag.push({ ...item, qty: item.qty || 1 });
    save(); renderBag(); openEl(bagDrawer);
  }
  window.FORME_ADD = addToBag;

  // Color dot swatches + Hover numeric quick-size add
  document.querySelectorAll('[data-fmcard]').forEach((card) => {
    const id = card.dataset.fmcard;
    const p = PRODUCTS[id]; if (!p) return;
    let activeColor = card.querySelector('.fm-sw.is-active')?.dataset.fmcol || 'Black';
    const media = card.querySelector('.fm-card__media');
    card.querySelectorAll('[data-fmcol]').forEach((sw) => {
      sw.addEventListener('click', () => {
        activeColor = sw.dataset.fmcol;
        card.querySelectorAll('[data-fmcol]').forEach((x) => x.classList.toggle('is-active', x === sw));
        media.classList.remove('tint-crimson', 'tint-forest', 'tint-slate', 'tint-oat');
        if (sw.dataset.fmtint) media.classList.add(sw.dataset.fmtint);
      });
    });
    card.querySelectorAll('[data-fmqsz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToBag({ title: p.title, variant: `${activeColor} · Size ${btn.dataset.fmqsz}`, price: p.price, img: p.img });
      });
    });
  });

  // Technical Fabric Feel Switcher
  const FABRICS = {
    airsculpt: {
      name: 'AirSculpt™ Weightless Knit',
      desc: 'Buttery soft, brushed matte interlock engineered for yoga, Pilates, and low-impact studio flows. Feels virtually weightless with 4-way recovery.',
      comp: 0.48, dry: 0.82, stretch: 0.98, img: 'forme-demo-images/beige-mat.jpg'
    },
    swiftdry: {
      name: 'SwiftDry™ Fastest-Drying Tech',
      desc: 'Cool-to-the-touch interior with ultra-breathable sweat-wicking yarns built for tempo runs, marathons, and heated studio sessions.',
      comp: 0.74, dry: 0.98, stretch: 0.90, img: 'forme-demo-images/hero-sprint.jpg'
    },
    holdmax: {
      name: 'HoldMax™ Sculpt Compression',
      desc: 'Sleek, supportive high-compression jersey that stays locked in through squats, sprints, and heavy strength training.',
      comp: 0.95, dry: 0.92, stretch: 0.86, img: 'forme-demo-images/hero-train.jpg'
    }
  };
  document.querySelectorAll('[data-fmfab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = FABRICS[btn.dataset.fmfab]; if (!f) return;
      document.querySelectorAll('[data-fmfab]').forEach((x) => x.classList.toggle('is-active', x === btn));
      document.getElementById('FmFabName').textContent = f.name;
      document.getElementById('FmFabDesc').textContent = f.desc;
      document.getElementById('FmMeterComp').style.setProperty('--w', String(f.comp));
      document.getElementById('FmMeterDry').style.setProperty('--w', String(f.dry));
      document.getElementById('FmMeterStretch').style.setProperty('--w', String(f.stretch));
      document.getElementById('FmFabImg').src = f.img;
    });
  });

  // 4 Athletic Retail Brand Palettes
  const PALETTES = {
    crimson: { acc: '#c8102e', ink: '#000000', surf: '#f5f5f5' },
    onyx: { acc: '#000000', ink: '#000000', surf: '#f4f4f4' },
    berry: { acc: '#8f2d56', ink: '#180d12', surf: '#f8f2f5' },
    forest: { acc: '#1e4d3b', ink: '#0f1c16', surf: '#f2f6f4' }
  };
  document.getElementById('FmStudioBtn')?.addEventListener('click', () => document.getElementById('FmStudioPanel')?.classList.toggle('is-open'));
  document.querySelectorAll('[data-fmpal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PALETTES[btn.dataset.fmpal]; if (!p) return;
      document.querySelectorAll('[data-fmpal]').forEach((x) => x.classList.toggle('is-active', x === btn));
      const r = document.documentElement.style;
      r.setProperty('--fm-accent', p.acc);
      r.setProperty('--fm-ink', p.ink);
      r.setProperty('--fm-surface', p.surf);
    });
  });
  document.getElementById('FmFontUpload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const face = new FontFace('FormeCustom', `url(${URL.createObjectURL(file)})`);
    face.load().then((l) => { document.fonts.add(l); document.documentElement.style.setProperty('--fm-font-display', `'FormeCustom', sans-serif`); });
  });

  // Search filter redirect
  document.getElementById('FmSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('FmSearchInput')?.value?.trim() || '';
    location.href = q ? `forme-shop.html?q=${encodeURIComponent(q)}` : 'forme-shop.html';
  });

  // Delegated listeners
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-fmbag-open]')) openEl(bagDrawer);
    if (e.target.closest('[data-fmbag-close]')) closeEl(bagDrawer);
    if (e.target.closest('[data-fmwish-open]')) openEl(wishDrawer);
    if (e.target.closest('[data-fmwish-close]')) closeEl(wishDrawer);
    if (e.target.closest('[data-fmmob-open]')) openEl(mobDrawer);
    if (e.target.closest('[data-fmmob-close]')) closeEl(mobDrawer);

    const qtyBtn = e.target.closest('[data-fmqty]');
    if (qtyBtn) {
      const [i, d] = qtyBtn.dataset.fmqty.split(':').map(Number);
      state.bag[i].qty += d;
      if (state.bag[i].qty <= 0) state.bag.splice(i, 1);
      save(); renderBag();
    }
    const wBtn = e.target.closest('[data-fmwish-toggle]');
    if (wBtn) {
      const id = wBtn.dataset.fmwishToggle;
      state.wish = state.wish.includes(id) ? state.wish.filter((x) => x !== id) : [...state.wish, id];
      save(); renderWish();
    }
    const addId = e.target.closest('[data-fmadd-id]');
    if (addId && PRODUCTS[addId.dataset.fmaddId]) {
      const p = PRODUCTS[addId.dataset.fmaddId];
      closeEl(wishDrawer);
      addToBag({ title: p.title, variant: 'Black · Size 4', price: p.price, img: p.img });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeEl(bagDrawer); closeEl(wishDrawer); closeEl(mobDrawer); mega?.classList.remove('is-open'); }
  });

  renderBag();
  renderWish();
})();
