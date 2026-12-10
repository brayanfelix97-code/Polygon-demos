/* ==========================================================================
   KINETIC 2.0 — Interactive Streetwear Storefront Engine
   Powers: Rotating Announcement Bar, Brutalist Mega Menu, Wishlist Drawer,
   Slide-Out Cart Drawer + Free Shipping Progress Bar + 1-Click Upsells +
   Confetti Add-to-Bag, Drop 05 Countdown Launch Gate, Fit Reviews Slider,
   Shoppable Lookbook Pins, Size Chart Modal, Colorway & Custom Font Upload
   ========================================================================== */
(function () {
  const FREE_SHIP = 12000; // $120.00 in cents

  window.KINETIC_CATALOG = [
    {
      id: 'hoodie',
      title: '500GSM WASHED BOXY HOODIE',
      cat: 'hoodies',
      tag: 'LOW STOCK',
      hot: true,
      price: 11800,
      compare: 14500,
      img: 'kinetic-demo-images/hoodie.jpg',
      imgs: ['kinetic-demo-images/hoodie.jpg', 'kinetic-demo-images/hero.jpg', 'kinetic-demo-images/tee.jpg'],
      kicker: 'SIGNATURE PIECE // DROP 04',
      desc: 'Custom-milled 500GSM French terry cotton with enzyme stone wash, double-lined structured hood, and architectural drop-shoulder drape.',
      fabric: '100% combed heavyweight 500GSM cotton fleece. Enzyme garment-washed charcoal fade. Zero-shrink pre-treated.',
      fit: 'Oversized boxy fit. Take true size for intended drop-shoulder drape, or size down for standard fit.',
      stockBySize: {
        S: { label: 'ONLY 3 LEFT IN S · NO RESTOCK', low: true, pct: 88 },
        M: { label: 'ONLY 2 LEFT IN M · SELLING FAST', low: true, pct: 92 },
        L: { label: 'IN STOCK · SHIPS IN 24H', low: false, pct: 84 },
        XL: { label: 'ONLY 4 LEFT IN XL · LOW STOCK', low: true, pct: 86 }
      }
    },
    {
      id: 'tee',
      title: '320GSM BONE BOXY TEE',
      cat: 'tees',
      tag: 'NEW DROP',
      hot: false,
      price: 5400,
      compare: 6800,
      img: 'kinetic-demo-images/tee.jpg',
      imgs: ['kinetic-demo-images/tee.jpg', 'kinetic-demo-images/hero.jpg', 'kinetic-demo-images/hoodie.jpg'],
      kicker: 'HEAVY JERSEY // DROP 04',
      desc: 'Architectural 320GSM heavyweight jersey tee in raw bone with a thick 1.25" ribbed collar that never loses structure.',
      fabric: '100% heavyweight 320GSM ring-spun cotton jersey. Custom pigment dye in Raw Bone.',
      fit: 'Relaxed cropped-boxy block with extended half-sleeves. True to size for an oversized drape.',
      stockBySize: {
        S: { label: 'IN STOCK · SHIPS IN 24H', low: false, pct: 74 },
        M: { label: 'IN STOCK · SHIPS IN 24H', low: false, pct: 78 },
        L: { label: 'ONLY 3 LEFT IN L · SELLING FAST', low: true, pct: 85 },
        XL: { label: 'ONLY 2 LEFT IN XL · NO RESTOCK', low: true, pct: 91 }
      }
    },
    {
      id: 'bomber',
      title: 'MATTE TECH UTILITY BOMBER',
      cat: 'outerwear',
      tag: 'ARCHIVE 04',
      hot: false,
      price: 16800,
      compare: 21000,
      img: 'kinetic-demo-images/jacket.jpg',
      imgs: ['kinetic-demo-images/jacket.jpg', 'kinetic-demo-images/hero.jpg', 'kinetic-demo-images/hoodie.jpg'],
      kicker: 'OUTERWEAR // DROP 04',
      desc: 'Water-repellent matte ripstop technical bomber with articulated sleeves, storm-flap welt pockets, and tonal matte hardware.',
      fabric: '3-layer matte ripstop nylon shell with lightweight recycled thermal fill and two-way brushed metal zip.',
      fit: 'Structured cropped bomber cut engineered to layer cleanly over 500GSM hoodies.',
      stockBySize: {
        S: { label: 'ONLY 2 LEFT IN S · LIMITED', low: true, pct: 90 },
        M: { label: 'ONLY 1 LEFT IN M · ALMOST GONE', low: true, pct: 95 },
        L: { label: 'IN STOCK · SHIPS IN 24H', low: false, pct: 82 },
        XL: { label: 'ONLY 2 LEFT IN XL · NO RESTOCK', low: true, pct: 91 }
      }
    },
    {
      id: 'cargo',
      title: 'ARCHIVE WIDE UTILITY CARGO',
      cat: 'bottoms',
      tag: 'DROP 04',
      hot: true,
      price: 13400,
      compare: 16500,
      img: 'kinetic-demo-images/hero.jpg',
      imgs: ['kinetic-demo-images/hero.jpg', 'kinetic-demo-images/jacket.jpg', 'kinetic-demo-images/hoodie.jpg'],
      kicker: 'HEAVY TWILL // DROP 04',
      desc: 'Heavyweight 14oz matte cotton-twill cargo pant featuring articulated knee pleats, bellows pockets, and hidden cinch hem toggles.',
      fabric: '14oz brushed ripstop cotton twill with reinforced double-needle seams and anodized matte hardware.',
      fit: 'Relaxed straight-wide leg with adjustable ankle toggles to stack cleanly over sneakers.',
      stockBySize: {
        S: { label: 'IN STOCK · SHIPS IN 24H', low: false, pct: 76 },
        M: { label: 'ONLY 3 LEFT IN M · LOW STOCK', low: true, pct: 84 },
        L: { label: 'ONLY 2 LEFT IN L · SELLING FAST', low: true, pct: 89 },
        XL: { label: 'IN STOCK · SHIPS IN 24H', low: false, pct: 79 }
      }
    }
  ];

  const fmt = (c) => '$' + (c / 100).toFixed(2);
  let bag = JSON.parse(localStorage.getItem('kinetic_bag_v2') || '[]');
  let wish = JSON.parse(localStorage.getItem('kinetic_wish_v2') || '["hoodie"]');

  function persist() {
    localStorage.setItem('kinetic_bag_v2', JSON.stringify(bag));
    localStorage.setItem('kinetic_wish_v2', JSON.stringify(wish));
  }

  function fireConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let canvas = document.getElementById('KConfettiCanvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'KConfettiCanvas';
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const hot = getComputedStyle(document.documentElement).getPropertyValue('--k-hot').trim() || '#e63926';
    const colors = [hot, '#0a0a0a', '#ffffff', '#d8d8d6', '#585858'];
    const parts = Array.from({ length: 58 }, () => {
      const a = Math.PI * 0.65 + (Math.random() - 0.5) * 1.4;
      const s = 5 + Math.random() * 9;
      return {
        x: window.innerWidth - 110 + (Math.random() - 0.5) * 70,
        y: 80,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 4,
        w: 6 + Math.random() * 5,
        h: 3 + Math.random() * 4,
        rot: Math.random() * 6,
        vrot: (Math.random() - 0.5) * 0.28,
        c: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      };
    });
    function step() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.26; p.rot += p.vrot; p.life -= 0.017;
        if (p.life > 0) {
          alive = true;
          ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    requestAnimationFrame(step);
  }

  function closeAll() {
    document.querySelectorAll('.k-drawer, .k-mobnav, .k-modal').forEach((el) => {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });
  }
  function openEl(id) {
    closeAll();
    const el = document.getElementById(id);
    if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); }
  }

  function renderBag() {
    const cnt = bag.reduce((s, i) => s + i.qty, 0);
    const tot = bag.reduce((s, i) => s + i.price * i.qty, 0);
    document.querySelectorAll('[data-k-count]').forEach((n) => { n.textContent = cnt; });
    const subEl = document.getElementById('KSub');
    if (subEl) subEl.textContent = fmt(tot);

    const shipBox = document.getElementById('KShipBox');
    const shipTxt = document.getElementById('KShip');
    const shipFill = document.getElementById('KShipFill');
    if (shipBox && shipTxt && shipFill) {
      const pct = Math.min(1, tot / FREE_SHIP);
      shipFill.style.transform = `scaleX(${pct})`;
      if (tot >= FREE_SHIP) {
        shipBox.classList.add('is-unlocked');
        shipTxt.textContent = '✓ FREE EXPRESS SHIPPING UNLOCKED ($120+)';
      } else {
        shipBox.classList.remove('is-unlocked');
        shipTxt.textContent = `ADD ${fmt(FREE_SHIP - tot)} MORE FOR FREE EXPRESS SHIPPING`;
      }
    }

    const itemsEl = document.getElementById('KItems');
    if (itemsEl) {
      itemsEl.innerHTML = bag.length
        ? bag.map((it, idx) => `
          <div class="k-citem">
            <img src="${it.img}" alt="${it.title}">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;gap:6px;">
                <strong style="font-size:0.86rem;">${it.title}</strong>
                <button type="button" data-k-rm="${idx}" style="background:none;border:none;cursor:pointer;font-size:0.85rem;">✕</button>
              </div>
              <div style="font-size:0.74rem;color:var(--k-muted);text-transform:uppercase;">${it.variant}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
                <div class="k-qty-box">
                  <button type="button" data-k-dec="${idx}">−</button>
                  <span>${it.qty}</span>
                  <button type="button" data-k-inc="${idx}">+</button>
                </div>
                <strong>${fmt(it.price * it.qty)}</strong>
              </div>
            </div>
          </div>`).join('')
        : '<p style="text-align:center;color:var(--k-muted);padding:34px 0;font-weight:700;letter-spacing:0.1em;">YOUR ARCHIVE BAG IS EMPTY.</p>';

      itemsEl.querySelectorAll('[data-k-inc]').forEach((b) => b.addEventListener('click', () => { bag[+b.dataset.kInc].qty++; persist(); renderBag(); }));
      itemsEl.querySelectorAll('[data-k-dec]').forEach((b) => b.addEventListener('click', () => {
        const i = +b.dataset.kDec; bag[i].qty--; if (bag[i].qty <= 0) bag.splice(i, 1); persist(); renderBag();
      }));
      itemsEl.querySelectorAll('[data-k-rm]').forEach((b) => b.addEventListener('click', () => { bag.splice(+b.dataset.kRm, 1); persist(); renderBag(); }));
    }

    const upEl = document.getElementById('KUpsells');
    if (upEl) {
      const inBag = new Set(bag.map((b) => b.id));
      const picks = window.KINETIC_CATALOG.filter((p) => !inBag.has(p.id)).slice(0, 2);
      const show = picks.length ? picks : window.KINETIC_CATALOG.slice(1, 3);
      upEl.innerHTML = show.map((p) => `
        <div class="k-up-row">
          <img src="${p.img}" alt="${p.title}">
          <div><strong>${p.title}</strong><span>${fmt(p.price)} · Size L</span></div>
          <button type="button" data-kup-add="${p.id}">+ ADD</button>
        </div>`).join('');
      upEl.querySelectorAll('[data-kup-add]').forEach((b) => b.addEventListener('click', () => window.KINETIC.addById(b.dataset.kupAdd, 'L')));
    }
  }

  function renderWish() {
    document.querySelectorAll('[data-kwish-count]').forEach((n) => { n.textContent = wish.length; });
    document.querySelectorAll('[data-kwish-toggle]').forEach((btn) => {
      const saved = wish.includes(btn.dataset.kwishToggle);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
    });
    const el = document.getElementById('KWishItems');
    if (!el) return;
    if (!wish.length) {
      el.innerHTML = '<p style="text-align:center;color:var(--k-muted);padding:34px 0;font-weight:700;letter-spacing:0.08em;">TAP ANY HEART TO SAVE PIECES FOR DROP 04.</p>';
      return;
    }
    el.innerHTML = wish.map((id) => {
      const p = window.KINETIC_CATALOG.find((x) => x.id === id);
      if (!p) return '';
      return `
        <div class="k-citem">
          <img src="${p.img}" alt="${p.title}">
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;gap:6px;">
              <strong style="font-size:0.86rem;">${p.title}</strong>
              <button type="button" data-kwish-rm="${p.id}" style="background:none;border:none;cursor:pointer;">✕</button>
            </div>
            <div style="font-size:0.78rem;color:var(--k-muted);margin:3px 0 8px;">${fmt(p.price)}</div>
            <button type="button" class="k-btn k-btn--primary" style="min-height:34px;padding:0 14px;font-size:0.68rem;" data-kwish-move="${p.id}">MOVE TO BAG (L)</button>
          </div>
        </div>`;
    }).join('');
    el.querySelectorAll('[data-kwish-rm]').forEach((b) => b.addEventListener('click', () => window.KINETIC.toggleWish(b.dataset.kwishRm)));
    el.querySelectorAll('[data-kwish-move]').forEach((b) => b.addEventListener('click', () => window.KINETIC.addById(b.dataset.kwishMove, 'L')));
  }

  window.KINETIC = {
    addItem({ id, title, variant, price, img }) {
      const f = bag.find((x) => x.title === title && x.variant === variant);
      if (f) f.qty++; else bag.push({ id, title, variant, price, img, qty: 1 });
      persist();
      renderBag();
      fireConfetti();
      openEl('KDrawer');
    },
    addById(id, size = 'L') {
      const p = window.KINETIC_CATALOG.find((x) => x.id === id) || window.KINETIC_CATALOG[0];
      this.addItem({ id: p.id, title: p.title, variant: `Size ${size}`, price: p.price, img: p.img });
    },
    toggleWish(id) {
      const i = wish.indexOf(id);
      if (i >= 0) wish.splice(i, 1); else wish.push(id);
      persist();
      renderWish();
    },
    openBag: () => openEl('KDrawer'),
    openWish: () => openEl('KWishDrawer'),
    openSizeGuide: () => openEl('KSizeModal'),
    closeAll
  };

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Rotating Announcement Bar
    const msgs = Array.from(document.querySelectorAll('.k-announce__msg'));
    if (msgs.length > 1) {
      let i = 0;
      const go = (n) => { msgs[i].classList.remove('is-active'); i = (n + msgs.length) % msgs.length; msgs[i].classList.add('is-active'); };
      setInterval(() => go(i + 1), 4000);
      document.getElementById('KAnnPrev')?.addEventListener('click', () => go(i - 1));
      document.getElementById('KAnnNext')?.addEventListener('click', () => go(i + 1));
    }

    // 2. Brutalist Mega Menu
    const mega = document.getElementById('KMegaMenu');
    const triggers = document.querySelectorAll('[data-kmega-trigger]');
    if (mega && triggers.length) {
      let t = null;
      const openM = () => { clearTimeout(t); mega.classList.add('is-open'); };
      const closeM = () => { t = setTimeout(() => mega.classList.remove('is-open'), 150); };
      triggers.forEach((tr) => {
        tr.addEventListener('mouseenter', openM);
        tr.addEventListener('mouseleave', closeM);
        tr.addEventListener('click', (e) => { e.preventDefault(); mega.classList.toggle('is-open'); });
      });
      mega.addEventListener('mouseenter', openM);
      mega.addEventListener('mouseleave', closeM);
    }

    // 3. Drop 05 Countdown Timer
    if (document.querySelector('[data-kcountdown]')) {
      const target = Date.now() + (1 * 86400 + 18 * 3600 + 42 * 60 + 19) * 1000;
      const tick = () => {
        const d = Math.max(0, target - Date.now());
        const pad = (v) => String(v).padStart(2, '0');
        document.querySelectorAll('[data-kcd="d"]').forEach((n) => { n.textContent = pad(Math.floor(d / 86400000)); });
        document.querySelectorAll('[data-kcd="h"]').forEach((n) => { n.textContent = pad(Math.floor((d % 86400000) / 3600000)); });
        document.querySelectorAll('[data-kcd="m"]').forEach((n) => { n.textContent = pad(Math.floor((d % 3600000) / 60000)); });
        document.querySelectorAll('[data-kcd="s"]').forEach((n) => { n.textContent = pad(Math.floor((d % 60000) / 1000)); });
      };
      tick();
      setInterval(tick, 1000);
    }

    // 4. Drop 05 VIP Early Access Gate
    document.getElementById('KGateForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const m = document.getElementById('KGateMsg');
      if (m) m.textContent = '✓ EARLY ACCESS UNLOCKED — USE CODE KINETIC10 FOR 10% OFF DROP 04.';
      fireConfetti();
      e.target.reset();
    });

    // 5. Fit Reviews Slider
    const rev = document.getElementById('KRevTrack');
    document.getElementById('KRevPrev')?.addEventListener('click', () => rev?.scrollBy({ left: -360, behavior: 'smooth' }));
    document.getElementById('KRevNext')?.addEventListener('click', () => rev?.scrollBy({ left: 360, behavior: 'smooth' }));

    // 6. Product Card Quick-Size + Add + Wishlist
    document.querySelectorAll('[data-card]').forEach((card) => {
      let sz = card.querySelector('.k-size-btn.is-active')?.dataset.sz || 'M';
      card.querySelectorAll('.k-size-btn').forEach((sb) => {
        sb.addEventListener('click', () => {
          card.querySelectorAll('.k-size-btn').forEach((x) => x.classList.remove('is-active'));
          sb.classList.add('is-active');
          sz = sb.dataset.sz;
        });
      });
      card.querySelector('[data-card-add]')?.addEventListener('click', () => {
        window.KINETIC.addItem({
          id: card.dataset.id || 'hoodie',
          title: card.dataset.title,
          variant: 'Size ' + sz,
          price: Number(card.dataset.price),
          img: card.dataset.img
        });
      });
    });

    document.querySelectorAll('[data-kwish-toggle]').forEach((b) => {
      b.addEventListener('click', () => window.KINETIC.toggleWish(b.dataset.kwishToggle));
    });

    // 7. Featured 2-Piece Bundle
    let kb = 1;
    const kPrice = document.getElementById('KBuyPrice');
    const kAdd = document.getElementById('KMainAdd');
    document.querySelectorAll('[data-kbundle]').forEach((b) => {
      b.addEventListener('click', () => {
        kb = Number(b.dataset.kbundle);
        document.querySelectorAll('[data-kbundle]').forEach((x) => x.classList.toggle('is-active', x === b));
        if (kPrice) kPrice.textContent = kb === 2 ? '$147.00' : '$118.00';
        if (kAdd) kAdd.textContent = kb === 2 ? 'ADD 2-PIECE FIT BUNDLE — $147.00' : 'ADD TO BAG — $118.00';
      });
    });
    kAdd?.addEventListener('click', () => {
      if (kb === 2) window.KINETIC.addItem({ id: 'bundle', title: 'DROP 04 FIT BUNDLE (HOODIE + TEE)', variant: 'Size L · Save $25', price: 14700, img: 'kinetic-demo-images/hoodie.jpg' });
      else window.KINETIC.addById('hoodie', 'L');
    });

    // 8. Shoppable Lookbook Hotspots
    const KLOOK = {
      hoodie: { id: 'hoodie', title: '500GSM BOXY HOODIE', price: 11800, img: 'kinetic-demo-images/hoodie.jpg', url: 'kinetic-product.html?item=hoodie' },
      cargo: { id: 'cargo', title: 'ARCHIVE WIDE UTILITY CARGO', price: 13400, img: 'kinetic-demo-images/hero.jpg', url: 'kinetic-product.html?item=cargo' }
    };
    let kPin = KLOOK.hoodie;
    document.querySelectorAll('[data-kpin]').forEach((pin) => {
      pin.addEventListener('click', () => {
        kPin = KLOOK[pin.dataset.kpin];
        document.querySelectorAll('[data-kpin]').forEach((p) => p.classList.toggle('is-active', p === pin));
        document.getElementById('KLookImg').src = kPin.img;
        document.getElementById('KLookTitle').textContent = kPin.title;
        document.getElementById('KLookTitle').href = kPin.url;
        document.getElementById('KLookView').href = kPin.url;
        document.getElementById('KLookPrice').textContent = fmt(kPin.price);
      });
    });
    document.getElementById('KLookAdd')?.addEventListener('click', () => window.KINETIC.addById(kPin.id, 'L'));

    // 9. Theme Studio (4 Colorways + Custom Font Upload)
    const studioBtn = document.getElementById('KStudioBtn');
    const studioPanel = document.getElementById('KStudioPanel');
    studioBtn?.addEventListener('click', () => studioPanel?.classList.toggle('is-open'));
    document.getElementById('KStudioClose')?.addEventListener('click', () => studioPanel?.classList.remove('is-open'));

    document.querySelectorAll('[data-kpal]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-kpal]').forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
        const [bg, surf, ink, hot, card] = b.dataset.kpal.split(',');
        const r = document.documentElement.style;
        r.setProperty('--k-bg', bg);
        r.setProperty('--k-surface', surf);
        r.setProperty('--k-ink', ink);
        r.setProperty('--k-accent', ink);
        r.setProperty('--k-hot', hot);
        if (card) r.setProperty('--k-card', card);
      });
    });

    document.getElementById('KFontUpload')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      const st = document.getElementById('KFontStatus');
      if (!file) return;
      try {
        const buf = await file.arrayBuffer();
        const f = new FontFace('KineticCustomDisplay', buf);
        await f.load();
        document.fonts.add(f);
        document.documentElement.style.setProperty('--k-font-display', "'KineticCustomDisplay', 'Anton', sans-serif");
        if (st) st.textContent = `✓ Loaded "${file.name}" across display headings!`;
      } catch {
        if (st) st.textContent = 'Upload a valid .woff2, .ttf, or .otf font file.';
      }
    });

    // 10. Global Drawer & Modal Triggers
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-k-open]')) openEl('KDrawer');
      if (e.target.closest('[data-kwish-open]')) openEl('KWishDrawer');
      if (e.target.closest('[data-kmenu-open]')) openEl('KMobNav');
      if (e.target.closest('[data-ksize-open]')) openEl('KSizeModal');
      if (e.target.closest('[data-k-close], [data-kmenu-close]')) closeAll();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); mega?.classList.remove('is-open'); } });

    renderBag();
    renderWish();
  });
})();
