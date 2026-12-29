/* SOLAIA — Sunlit Coastal Resort & Live Monogram Embroidery Storefront Engine */
(function () {
  const PRODUCTS = {
    sydney: {
      id: 'sydney', title: 'Sydney Monogram Canvas Tote', cat: 'Totes & Bags', sub: 'Heavyweight Canvas · Custom Embroidery', price: 7800,
      img: 'solaia-demo-images/u-tote-2.jpg', altImg: 'solaia-demo-images/u-straw-bag.jpg', badge: 'Bestseller',
      desc: 'Structured sunlit resort tote tailored in 18oz cotton canvas with reinforced handles and complimentary three-initial custom embroidery.'
    },
    pompom: {
      id: 'pompom', title: 'Capri Pompom Woven Straw Tote', cat: 'Totes & Bags', sub: 'Handwoven Palm · Blush Pompoms', price: 8400,
      img: 'solaia-demo-images/u-straw-bag.jpg', altImg: 'solaia-demo-images/u-tote-2.jpg', badge: 'New Drop',
      desc: 'Artisan-woven beach basket finished with blush cotton pompoms and contrast coastal ribbon trim.'
    },
    vacayhat: {
      id: 'vacayhat', title: 'Riviera Embroidered Sun Hat', cat: 'Sun Hats', sub: 'UPF 50+ Raffia · Custom Script', price: 5800,
      img: 'solaia-demo-images/u-pool-hat.jpg', altImg: 'solaia-demo-images/u-white-dress.jpg', badge: 'Fan Favorite',
      desc: 'Wide-brim woven resort sun hat finished with hand-stitched script lettering and a grosgrain inner sweatband.'
    },
    cabana: {
      id: 'cabana', title: 'Malibu Cabana Towel & Shirt Set', cat: 'Poolside', sub: 'Turkish Cotton · Powder Blue', price: 9200,
      img: 'solaia-demo-images/u-flatlay-1.jpg', altImg: 'solaia-demo-images/u-pool-5.jpg', badge: 'Gift Set',
      desc: 'Plush powder-blue resort towel paired with our breezy striped cotton cover-up shirt — ready for custom monogramming.'
    },
    shellclutch: {
      id: 'shellclutch', title: 'Riviera Seashell Clutch & Sunnies', cat: 'Gifts & Goodies', sub: 'Champagne Gold · Resort Edit', price: 6800,
      img: 'solaia-demo-images/u-flatlay-2.jpg', altImg: 'solaia-demo-images/u-boug-1.jpg', badge: 'Limited',
      desc: 'Sculpted gold seashell minaudiere paired with white cat-eye Resort frames in a keepsake linen dust bag.'
    },
    boater: {
      id: 'boater', title: 'Solaia Ribbon Boater Hat', cat: 'Sun Hats', sub: 'Ivory Grosgrain Band · Packable', price: 5400,
      img: 'solaia-demo-images/u-white-dress.jpg', altImg: 'solaia-demo-images/u-hat-1.jpg', badge: 'New Color',
      desc: 'Open-weave straw boater finished with a double-wrapped ivory ribbon band made for poolside lunches.'
    },
    floraldress: {
      id: 'floraldress', title: 'Amalfi Sun Dress & Floppy Hat', cat: 'Poolside', sub: 'Breathable Cotton · Resort Fit', price: 11800,
      img: 'solaia-demo-images/u-hat-1.jpg', altImg: 'solaia-demo-images/u-pink-bldg-3.jpg', badge: 'Resort Edit',
      desc: 'Breezy sunlit coastal sundress with beaded tie straps, paired effortlessly with our woven wave-brim sun hat.'
    },
    villatowel: {
      id: 'villatowel', title: 'Palm Villa Monogram Pool Towel', cat: 'Gifts & Goodies', sub: 'Oversized 600GSM · Plush Terry', price: 5200,
      img: 'solaia-demo-images/u-pool-5.jpg', altImg: 'solaia-demo-images/u-flatlay-1.jpg', badge: 'Monogram Ready',
      desc: 'Resort-weight Turkish cotton pool towel stitched with your choice of monogram crest and coastal thread.'
    }
  };
  window.SOLAIA_PRODUCTS = PRODUCTS;

  const state = {
    bag: JSON.parse(localStorage.getItem('solaia_bag') || '[]'),
    wish: JSON.parse(localStorage.getItem('solaia_wish') || '["sydney"]'),
    slide: 0,
    monoStyle: 'circle',
    monoThread: '#d8839f',
    monoThreadName: 'Blush Rose',
    monoText: 'SBL'
  };

  const fmt = (c) => '$' + (c / 100).toFixed(0);
  const fmt2 = (c) => '$' + (c / 100).toFixed(2);
  const save = () => {
    localStorage.setItem('solaia_bag', JSON.stringify(state.bag));
    localStorage.setItem('solaia_wish', JSON.stringify(state.wish));
  };

  // Floating pill header scroll depth
  const hdr = document.getElementById('SlHeader') || document.querySelector('.sl-header');
  if (hdr && !hdr.classList.contains('sl-header--solid')) {
    const syncHdr = () => hdr.classList.toggle('is-scrolled', window.scrollY > 36);
    window.addEventListener('scroll', syncHdr, { passive: true });
    syncHdr();
  }

  // Hover-bridged mega menu with 150ms close grace
  const mega = document.getElementById('SlMegaMenu');
  const navTriggers = document.querySelectorAll('[data-slmega-open]');
  let megaTimer = null;
  const cancelClose = () => { if (megaTimer) { clearTimeout(megaTimer); megaTimer = null; } };
  const schedClose = () => {
    cancelClose();
    megaTimer = setTimeout(() => {
      mega?.classList.remove('is-open');
      navTriggers.forEach((b) => b.classList.remove('is-active'));
    }, 150);
  };
  navTriggers.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      cancelClose();
      navTriggers.forEach((b) => b.classList.toggle('is-active', b === btn));
      mega?.classList.add('is-open');
    });
    btn.addEventListener('click', () => {
      cancelClose();
      const open = mega?.classList.contains('is-open') && btn.classList.contains('is-active');
      navTriggers.forEach((b) => b.classList.toggle('is-active', !open && b === btn));
      mega?.classList.toggle('is-open', !open);
    });
  });
  hdr?.addEventListener('mouseenter', cancelClose);
  mega?.addEventListener('mouseenter', cancelClose);
  hdr?.addEventListener('mouseleave', schedClose);

  // Automatic 3-slide full-screen resort hero
  const slides = [...document.querySelectorAll('.sl-slide')];
  const dots = [...document.querySelectorAll('[data-slslide-dot]')];
  const slidePosLbl = document.getElementById('SlSlidePosLbl');
  const alignBtns = [...document.querySelectorAll('[data-slmob-align]')];
  let slideTimer = null;
  function syncSlideAlignUI() {
    const active = slides[state.slide];
    if (!active) return;
    if (slidePosLbl) slidePosLbl.textContent = `Slide ${state.slide + 1}`;
    const cur = active.dataset.mobAlign || 'center';
    alignBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.slmobAlign === cur));
  }
  function goSlide(idx) {
    if (!slides.length) return;
    state.slide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.remove('is-active');
      if (i === state.slide) { void s.offsetWidth; s.classList.add('is-active'); }
    });
    dots.forEach((d, i) => {
      d.classList.remove('is-active');
      if (i === state.slide) { void d.offsetWidth; d.classList.add('is-active'); }
    });
    syncSlideAlignUI();
  }
  alignBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const active = slides[state.slide];
      if (!active) return;
      active.dataset.mobAlign = btn.dataset.slmobAlign;
      syncSlideAlignUI();
    });
  });
  function startAuto() {
    clearInterval(slideTimer);
    if (slides.length > 1) slideTimer = setInterval(() => goSlide(state.slide + 1), 5500);
  }
  document.querySelector('[data-slslide-prev]')?.addEventListener('click', () => { goSlide(state.slide - 1); startAuto(); });
  document.querySelector('[data-slslide-next]')?.addEventListener('click', () => { goSlide(state.slide + 1); startAuto(); });
  dots.forEach((d) => d.addEventListener('click', () => { goSlide(Number(d.dataset.slslideDot)); startAuto(); }));
  if (slides.length) { goSlide(0); startAuto(); }

  // Live Drop Countdown Timer
  const dEl = document.getElementById('SlDays');
  const hEl = document.getElementById('SlHours');
  const mEl = document.getElementById('SlMins');
  const sEl = document.getElementById('SlSecs');
  if (dEl && sEl) {
    let rem = (14 * 86400) + (10 * 3600) + (53 * 60) + 45;
    const tick = () => {
      rem = Math.max(0, rem - 1);
      const d = Math.floor(rem / 86400);
      const h = Math.floor((rem % 86400) / 3600);
      const m = Math.floor((rem % 3600) / 60);
      const s = rem % 60;
      dEl.textContent = String(d).padStart(2, '0');
      hEl.textContent = String(h).padStart(2, '0');
      mEl.textContent = String(m).padStart(2, '0');
      sEl.textContent = String(s).padStart(2, '0');
    };
    setInterval(tick, 1000);
  }

  // LIVE SVG MONOGRAM EMBROIDERY RENDERER (Home Studio + PDP)
  function renderMonogram() {
    const svg = document.getElementById('SlMonoSvg');
    if (!svg) return;
    const raw = (state.monoText || 'SBL').toUpperCase().replace(/[^A-Z&]/g, '').slice(0, 3) || 'SBL';
    const col = state.monoThread;
    let inner = '';
    if (state.monoStyle === 'circle') {
      inner = `<circle cx="90" cy="62" r="46" fill="none" stroke="${col}" stroke-width="2.4" stroke-dasharray="3 2"/>
               <circle cx="90" cy="62" r="40" fill="none" stroke="${col}" stroke-width="1"/>
               <text x="90" y="74" text-anchor="middle" fill="${col}" font-family="'Cormorant Garamond',serif" font-size="36" font-weight="700" letter-spacing="3">${raw}</text>`;
    } else if (state.monoStyle === 'classic') {
      inner = `<line x1="36" y1="34" x2="144" y2="34" stroke="${col}" stroke-width="1.2"/>
               <text x="90" y="75" text-anchor="middle" fill="${col}" font-family="'Cormorant Garamond',serif" font-size="44" font-weight="600" letter-spacing="6">${raw}</text>
               <line x1="36" y1="88" x2="144" y2="88" stroke="${col}" stroke-width="1.2"/>`;
    } else if (state.monoStyle === 'script') {
      inner = `<text x="90" y="78" text-anchor="middle" fill="${col}" font-family="'Sacramento',cursive" font-size="56">${raw}</text>`;
    } else if (state.monoStyle === 'diamond') {
      inner = `<polygon points="90,12 150,62 90,112 30,62" fill="none" stroke="${col}" stroke-width="2"/>
               <text x="90" y="73" text-anchor="middle" fill="${col}" font-family="'Cormorant Garamond',serif" font-size="34" font-weight="700" letter-spacing="4">${raw}</text>`;
    } else if (state.monoStyle === 'stacked') {
      const a = raw[0] || 'S', b = raw[1] || 'B', c = raw[2] || 'L';
      inner = `<text x="58" y="70" text-anchor="middle" fill="${col}" font-family="'Cormorant Garamond',serif" font-size="28" font-weight="600">${a}</text>
               <text x="90" y="78" text-anchor="middle" fill="${col}" font-family="'Cormorant Garamond',serif" font-size="52" font-weight="700">${b}</text>
               <text x="122" y="70" text-anchor="middle" fill="${col}" font-family="'Cormorant Garamond',serif" font-size="28" font-weight="600">${c}</text>`;
    } else {
      inner = `<path d="M90 22 C82 30, 82 38, 90 42 C98 38, 98 30, 90 22 Z M72 34 C80 34, 86 38, 90 42 M108 34 C100 34, 94 38, 90 42" fill="none" stroke="${col}" stroke-width="1.6"/>
               <text x="90" y="84" text-anchor="middle" fill="${col}" font-family="'Cormorant Garamond',serif" font-size="38" font-weight="700" letter-spacing="5">${raw}</text>`;
    }
    svg.innerHTML = inner;
    const lbl = document.getElementById('SlThreadLbl');
    if (lbl) lbl.textContent = state.monoThreadName;
  }

  document.querySelectorAll('[data-slstyle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.monoStyle = btn.dataset.slstyle;
      document.querySelectorAll('[data-slstyle]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderMonogram();
    });
  });
  document.querySelectorAll('[data-slthread]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.monoThread = btn.dataset.slthread;
      state.monoThreadName = btn.dataset.slthreadName || 'Custom';
      document.querySelectorAll('[data-slthread]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderMonogram();
    });
  });
  document.getElementById('SlMonoInput')?.addEventListener('input', (e) => {
    state.monoText = e.target.value;
    renderMonogram();
  });
  document.getElementById('SlMonoAddBtn')?.addEventListener('click', () => {
    const p = PRODUCTS.sydney;
    const raw = (state.monoText || 'SBL').toUpperCase().slice(0, 3);
    addToBag({
      title: p.title,
      variant: `Monogram "${raw}" · ${state.monoStyle} · ${state.monoThreadName}`,
      price: p.price,
      img: p.img
    });
  });
  renderMonogram();

  // Click-to-copy promo codes
  document.querySelectorAll('[data-slcopy]').forEach((card) => {
    card.addEventListener('click', () => {
      const code = card.dataset.slcopy;
      navigator.clipboard?.writeText(code).catch(() => {});
      const tag = card.querySelector('code');
      if (tag) {
        const orig = tag.textContent;
        tag.textContent = `Copied ${code} ✓`;
        setTimeout(() => (tag.textContent = orig), 1800);
      }
    });
  });

  // Scroll Reveal Observer
  const revEls = document.querySelectorAll('[data-slreveal]');
  if (revEls.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-slreveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.1) el.classList.add('is-in');
      else io.observe(el);
    });
  }

  // Drawers (Bag, Wishlist, Mobile — mutually exclusive toggle on mobile!)
  const bagDrawer = document.getElementById('SlBagDrawer');
  const wishDrawer = document.getElementById('SlWishDrawer');
  const mobDrawer = document.getElementById('SlMobDrawer');
  const allDrawers = [bagDrawer, wishDrawer, mobDrawer];
  const openEl = (el) => {
    if (!el) return;
    allDrawers.forEach((d) => { if (d && d !== el) { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); } });
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  };
  const closeEl = (el) => { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } };
  const toggleEl = (el) => { if (!el) return; if (el.classList.contains('is-open')) closeEl(el); else openEl(el); };

  function renderBag() {
    const count = state.bag.reduce((s, i) => s + i.qty, 0);
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    document.querySelectorAll('[data-slbag-count]').forEach((e) => (e.textContent = count));
    const sub = document.getElementById('SlBagSub');
    const txt = document.getElementById('SlShipTxt');
    const fill = document.getElementById('SlShipFill');
    const list = document.getElementById('SlBagItems');
    if (sub) sub.textContent = fmt2(total);
    if (txt && fill) {
      const thresh = 12500;
      if (total >= thresh) {
        txt.innerHTML = '✓ <strong>Free Coastal Gift Wrap &amp; Express Shipping</strong> Unlocked';
        fill.style.setProperty('--p', '1');
      } else {
        txt.innerHTML = `Add <strong>${fmt2(thresh - total)}</strong> for Free Gift Wrap &amp; Shipping`;
        fill.style.setProperty('--p', String(Math.min(1, total / thresh)));
      }
    }
    if (!list) return;
    if (!state.bag.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--sl-muted);padding:34px 0;">Your sunshine bag is empty.</p>';
      return;
    }
    list.innerHTML = state.bag.map((it, idx) => `
      <div class="sl-citem">
        <img src="${it.img}" alt="${it.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:4px;">
          <strong style="font-family:var(--sl-font-display);font-size:18px;line-height:1.15;">${it.title}</strong>
          <span style="font-size:12px;color:var(--sl-muted);">${it.variant}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
            <div class="sl-qty">
              <button type="button" data-slqty="${idx}:-1">−</button>
              <span>${it.qty}</span>
              <button type="button" data-slqty="${idx}:1">+</button>
            </div>
            <strong>${fmt2(it.price * it.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderWish() {
    document.querySelectorAll('[data-slwish-count]').forEach((e) => (e.textContent = state.wish.length));
    document.querySelectorAll('[data-slwish-toggle]').forEach((btn) => {
      const saved = state.wish.includes(btn.dataset.slwishToggle);
      btn.classList.toggle('is-saved', saved);
      btn.textContent = saved ? '♥' : '♡';
    });
    const list = document.getElementById('SlWishItems');
    if (!list) return;
    if (!state.wish.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--sl-muted);padding:34px 0;">Save your favorite pieces here.</p>';
      return;
    }
    list.innerHTML = state.wish.map((id) => {
      const p = PRODUCTS[id]; if (!p) return '';
      return `<div class="sl-citem">
        <img src="${p.img}" alt="${p.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
          <strong style="font-family:var(--sl-font-display);font-size:18px;">${p.title}</strong>
          <span style="font-size:13px;font-weight:700;">${fmt(p.price)}</span>
          <div style="display:flex;gap:8px;margin-top:auto;">
            <button type="button" class="sl-card__add" data-sladd-id="${p.id}">Add to Bag</button>
            <button type="button" class="sl-card__add" style="background:var(--sl-surface);" data-slwish-toggle="${p.id}">Remove</button>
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
  window.SOLAIA_ADD = addToBag;

  // 4 Pastel Brand Palettes + Live Editable Page Background & Independent Top Awning Color
  const PALETTES = {
    blush: { bg: '#fffdfb', surf: '#fcf5f7', blush: '#f7dfe6', sky: '#d7e7f6', acc: '#d8839f', ink: '#3c2f32' },
    lemon: { bg: '#fffef9', surf: '#fbf6e8', blush: '#f8ebd0', sky: '#d9e8f5', acc: '#c7923e', ink: '#3b3328' },
    sky:   { bg: '#fbfdff', surf: '#f2f7fc', blush: '#d7e8f7', sky: '#f6dfe7', acc: '#5e90c2', ink: '#263442' },
    sage:  { bg: '#fbfdfb', surf: '#f2f7f3', blush: '#dcebe1', sky: '#f3ebe0', acc: '#618f76', ink: '#293830' }
  };
  const bgInp = document.getElementById('SlBgColor');
  const awningInp = document.getElementById('SlAwningColor');
  let customAwning = false;

  document.getElementById('SlStudioBtn')?.addEventListener('click', () => document.getElementById('SlStudioPanel')?.classList.toggle('is-open'));
  document.querySelectorAll('[data-slpal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PALETTES[btn.dataset.slpal]; if (!p) return;
      document.querySelectorAll('[data-slpal]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const r = document.documentElement.style;
      r.setProperty('--sl-bg', p.bg);
      r.setProperty('--sl-surface', p.surf);
      r.setProperty('--sl-blush', p.blush);
      r.setProperty('--sl-sky', p.sky);
      r.setProperty('--sl-accent', p.acc);
      r.setProperty('--sl-ink', p.ink);
      customAwning = false;
      r.removeProperty('--sl-awning');
      if (bgInp) bgInp.value = p.bg;
      if (awningInp) awningInp.value = p.bg;
    });
  });

  // Editing Page Background automatically updates the page, bottom scallops, and top awning (unless overridden)
  bgInp?.addEventListener('input', (e) => {
    const val = e.target.value;
    document.documentElement.style.setProperty('--sl-bg', val);
    if (!customAwning && awningInp) awningInp.value = val;
  });

  // Editing Top Scallop Awning independently overrides just the top canopy + scallops
  awningInp?.addEventListener('input', (e) => {
    customAwning = true;
    document.documentElement.style.setProperty('--sl-awning', e.target.value);
  });

  // Match BG button snaps top awning back to follow Page Background
  document.getElementById('SlAwningSync')?.addEventListener('click', () => {
    customAwning = false;
    document.documentElement.style.removeProperty('--sl-awning');
    if (bgInp && awningInp) awningInp.value = bgInp.value;
  });
  document.getElementById('SlFontUpload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const face = new FontFace('SolaiaCustom', `url(${URL.createObjectURL(file)})`);
    face.load().then((l) => { document.fonts.add(l); document.documentElement.style.setProperty('--sl-font-display', `'SolaiaCustom', serif`); });
  });

  // Delegated listeners
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-slbag-open]')) toggleEl(bagDrawer);
    if (e.target.closest('[data-slbag-close]')) closeEl(bagDrawer);
    if (e.target.closest('[data-slwish-open]')) toggleEl(wishDrawer);
    if (e.target.closest('[data-slwish-close]')) closeEl(wishDrawer);
    if (e.target.closest('[data-slmob-open]')) toggleEl(mobDrawer);
    if (e.target.closest('[data-slmob-close]')) closeEl(mobDrawer);

    const qtyBtn = e.target.closest('[data-slqty]');
    if (qtyBtn) {
      const [i, d] = qtyBtn.dataset.slqty.split(':').map(Number);
      state.bag[i].qty += d;
      if (state.bag[i].qty <= 0) state.bag.splice(i, 1);
      save(); renderBag();
    }
    const wBtn = e.target.closest('[data-slwish-toggle]');
    if (wBtn) {
      const id = wBtn.dataset.slwishToggle;
      state.wish = state.wish.includes(id) ? state.wish.filter((x) => x !== id) : [...state.wish, id];
      save(); renderWish();
    }
    const addBtn = e.target.closest('[data-sladd-id]');
    if (addBtn && PRODUCTS[addBtn.dataset.sladdId]) {
      const p = PRODUCTS[addBtn.dataset.sladdId];
      closeEl(wishDrawer);
      addToBag({ title: p.title, variant: 'Signature Monogram · Blush Rose', price: p.price, img: p.img });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeEl(bagDrawer); closeEl(wishDrawer); closeEl(mobDrawer); mega?.classList.remove('is-open'); }
  });

  renderBag();
  renderWish();
})();
