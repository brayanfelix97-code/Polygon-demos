/* ORÉA 2.0 Interactive Storefront Engine */
(function () {
  const PRODUCTS = {
    medallion: { id: 'medallion', title: 'Solaire Engraved Medallion', price: 12800, cat: 'Necklaces', img: 'orea-demo-images/pendant.jpg', tag: 'Engravable', desc: 'Hand-brushed 18k gold vermeil oval medallion suspended on a delicate 18" cable chain. Custom engraved in our studio.' },
    rings: { id: 'rings', title: 'Sculpted Dome Ring Trio', price: 11200, cat: 'Rings', img: 'orea-demo-images/ring-stack.jpg', tag: 'Bestseller', desc: 'Three stackable architectural dome bands cast in recycled sterling silver and plated in thick 2.5-micron 18k gold vermeil.' },
    hoops: { id: 'hoops', title: 'Louvre Sculptural Hoops', price: 8800, cat: 'Earrings', img: 'orea-demo-images/hoops.jpg', tag: 'Featherlight', desc: 'Hollow-core sculptural huggie hoops designed for all-day weightless wear with secure click-top clasps.' },
    cuff: { id: 'cuff', title: 'Travertine Minimal Cuff', price: 9600, cat: 'Bracelets', img: 'orea-demo-images/bracelet.jpg', tag: 'Waterproof', desc: 'Fluid open silhouette cuff paired with a fine heirloom chain link. Sweatproof, waterproof, and tarnish-resistant.' }
  };
  window.OREA_PRODUCTS = PRODUCTS;

  const METALS = {
    gold: { label: '18k Gold Vermeil', delta: 0, cls: '' },
    silver: { label: 'Sterling Silver', delta: -1200, cls: 'metal-silver' },
    rose: { label: '14k Rose Gold', delta: 800, cls: 'metal-rose' }
  };
  window.OREA_METALS = METALS;

  const ANNOUNCE = [
    'COMPLIMENTARY VELVET GIFT BOX ON EVERY ORDER · FREE INSURED SHIPPING OVER $150',
    'BUILD YOUR 3-PIECE GOLD STACK & SAVE 20% AUTOMATICALLY',
    'FREE CUSTOM STUDIO ENGRAVING ON ALL MEDALLIONS · 2-YEAR TARNISH WARRANTY'
  ];

  const state = {
    bag: JSON.parse(localStorage.getItem('orea_bag') || '[]'),
    wish: JSON.parse(localStorage.getItem('orea_wish') || '["medallion"]'),
    stack: [],
    giftBox: true,
    giftNote: '',
    annIdx: 0
  };

  const fmt = (c) => '$' + (c / 100).toFixed(2);
  const save = () => {
    localStorage.setItem('orea_bag', JSON.stringify(state.bag));
    localStorage.setItem('orea_wish', JSON.stringify(state.wish));
  };

  // Rotating announcement bar
  const annText = document.getElementById('OAnnText');
  if (annText) {
    const showAnn = (i) => {
      state.annIdx = (i + ANNOUNCE.length) % ANNOUNCE.length;
      annText.textContent = ANNOUNCE[state.annIdx];
    };
    document.querySelector('[data-oann-prev]')?.addEventListener('click', () => showAnn(state.annIdx - 1));
    document.querySelector('[data-oann-next]')?.addEventListener('click', () => showAnn(state.annIdx + 1));
    setInterval(() => showAnn(state.annIdx + 1), 5200);
  }

  // Bag & Wishlist Drawers
  const bagDrawer = document.getElementById('OBagDrawer');
  const wishDrawer = document.getElementById('OWishDrawer');
  const mobNav = document.getElementById('OMobNav');
  const sizeModal = document.getElementById('OSizeModal');

  const openEl = (el) => { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } };
  const closeEl = (el) => { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } };

  function renderBag() {
    const count = state.bag.reduce((s, i) => s + i.qty, 0);
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    document.querySelectorAll('[data-obag-count]').forEach((el) => (el.textContent = count));
    const subEl = document.getElementById('OBagSub');
    const shipTxt = document.getElementById('OShipTxt');
    const shipFill = document.getElementById('OShipFill');
    const listEl = document.getElementById('OBagItems');
    if (subEl) subEl.textContent = fmt(total);
    if (shipTxt && shipFill) {
      const thresh = 15000;
      if (total >= thresh) {
        shipTxt.innerHTML = '✓ <strong>Complimentary Insured Express Shipping</strong> Unlocked';
        shipFill.style.setProperty('--p', '1');
      } else {
        shipTxt.innerHTML = 'Add <strong>' + fmt(thresh - total) + '</strong> more for Free Insured Shipping';
        shipFill.style.setProperty('--p', String(Math.min(1, total / thresh)));
      }
    }
    if (!listEl) return;
    if (!state.bag.length) {
      listEl.innerHTML = '<p style="text-align:center;color:var(--o-muted);padding:34px 0;">Your velvet jewelry bag is empty.</p>';
      return;
    }
    listEl.innerHTML = state.bag.map((it, idx) => `
      <div class="o-citem">
        <img src="${it.img}" alt="${it.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:4px;">
          <strong style="font-family:var(--o-font-display);font-size:19px;line-height:1.15;">${it.title}</strong>
          <span style="font-size:12px;color:var(--o-muted);">${it.variant}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
            <div class="o-qty">
              <button type="button" data-oqty="${idx}:-1">−</button>
              <span>${it.qty}</span>
              <button type="button" data-oqty="${idx}:1">+</button>
            </div>
            <strong>${fmt(it.price * it.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderWish() {
    document.querySelectorAll('[data-owish-count]').forEach((el) => (el.textContent = state.wish.length));
    document.querySelectorAll('[data-owish-toggle]').forEach((btn) => {
      const saved = state.wish.includes(btn.dataset.owishToggle);
      btn.classList.toggle('is-saved', saved);
      btn.textContent = saved ? '♥' : '♡';
    });
    const wList = document.getElementById('OWishItems');
    if (!wList) return;
    if (!state.wish.length) {
      wList.innerHTML = '<p style="text-align:center;color:var(--o-muted);padding:34px 0;">Tap ♡ on any piece to save it to your jewelry box.</p>';
      return;
    }
    wList.innerHTML = state.wish.map((id) => {
      const p = PRODUCTS[id];
      if (!p) return '';
      return `<div class="o-citem">
        <img src="${p.img}" alt="${p.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
          <strong style="font-family:var(--o-font-display);font-size:19px;">${p.title}</strong>
          <span style="font-size:13px;font-weight:600;">${fmt(p.price)}</span>
          <div style="display:flex;gap:8px;margin-top:auto;">
            <button type="button" class="o-btn o-btn--pri" style="min-height:34px;padding:0 14px;font-size:10.5px;" data-oadd-id="${p.id}">Add to Bag</button>
            <button type="button" class="o-btn o-btn--out" style="min-height:34px;padding:0 12px;font-size:10.5px;" data-owish-toggle="${p.id}">Remove</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  function addToBag(item) {
    const existing = state.bag.find((x) => x.title === item.title && x.variant === item.variant);
    if (existing) existing.qty += (item.qty || 1);
    else state.bag.push({ ...item, qty: item.qty || 1 });
    save();
    renderBag();
    openEl(bagDrawer);
  }
  window.OREA_ADD = addToBag;

  // Metal finish swatches on product cards
  document.querySelectorAll('[data-ocard]').forEach((card) => {
    const id = card.dataset.ocard;
    const prod = PRODUCTS[id];
    if (!prod) return;
    let activeMetal = 'gold';
    const media = card.querySelector('.o-card__media');
    const lbl = card.querySelector('[data-ometal-lbl]');
    const priceEl = card.querySelector('[data-oprice]');

    card.querySelectorAll('[data-ometal]').forEach((sw) => {
      sw.addEventListener('click', (e) => {
        e.preventDefault();
        activeMetal = sw.dataset.ometal;
        card.querySelectorAll('[data-ometal]').forEach((x) => x.classList.toggle('is-active', x === sw));
        const m = METALS[activeMetal];
        media.classList.remove('metal-silver', 'metal-rose');
        if (m.cls) media.classList.add(m.cls);
        if (lbl) lbl.textContent = m.label;
        if (priceEl) priceEl.textContent = fmt(prod.price + m.delta);
      });
    });

    card.querySelector('[data-ocard-add]')?.addEventListener('click', () => {
      const m = METALS[activeMetal];
      addToBag({ title: prod.title, variant: m.label, price: prod.price + m.delta, img: prod.img });
    });
  });

  // Live Custom Engraving Studio
  const engInput = document.getElementById('OEngInput');
  const engPreview = document.getElementById('OEngPreview');
  const engMedal = document.getElementById('OEngMedallion');
  const engAddBtn = document.getElementById('OEngAddBtn');
  if (engInput && engPreview && engMedal) {
    let engMetal = 'gold';
    let engFont = 'script';
    const syncEng = () => {
      const val = (engInput.value || '').trim();
      engPreview.textContent = val || 'C · M';
      engPreview.className = 'o-medallion__text' + (engFont === 'roman' ? ' font-roman' : engFont === 'sans' ? ' font-sans' : '');
      engMedal.classList.remove('metal-silver', 'metal-rose');
      if (METALS[engMetal].cls) engMedal.classList.add(METALS[engMetal].cls);
      const price = PRODUCTS.medallion.price + METALS[engMetal].delta;
      if (engAddBtn) engAddBtn.textContent = `Add Engraved Medallion — ${fmt(price)}`;
    };
    const triggerSheen = () => {
      engMedal.classList.remove('is-sheen');
      engPreview.classList.remove('is-etch');
      void engMedal.offsetWidth;
      engMedal.classList.add('is-sheen');
      engPreview.classList.add('is-etch');
    };
    engInput.addEventListener('input', () => { syncEng(); triggerSheen(); });
    document.querySelectorAll('[data-eng-font]').forEach((b) => {
      b.addEventListener('click', () => {
        engFont = b.dataset.engFont;
        document.querySelectorAll('[data-eng-font]').forEach((x) => x.classList.toggle('is-active', x === b));
        syncEng(); triggerSheen();
      });
    });
    document.querySelectorAll('[data-eng-metal]').forEach((b) => {
      b.addEventListener('click', () => {
        engMetal = b.dataset.engMetal;
        document.querySelectorAll('[data-eng-metal]').forEach((x) => x.classList.toggle('is-active', x === b));
        syncEng(); triggerSheen();
      });
    });
    const spawnGoldDust = (el) => {
      const r = el.getBoundingClientRect();
      for (let i = 0; i < 16; i++) {
        const s = document.createElement('span');
        s.className = 'o-spark';
        const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.3;
        const dist = 36 + Math.random() * 64;
        s.style.left = (r.left + r.width / 2) + 'px';
        s.style.top = (r.top + r.height / 2) + 'px';
        s.style.setProperty('--tx', Math.cos(ang) * dist + 'px');
        s.style.setProperty('--ty', (Math.sin(ang) * dist - 18) + 'px');
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 820);
      }
    };
    engAddBtn?.addEventListener('click', () => {
      spawnGoldDust(engAddBtn);
      const text = (engInput.value || 'C · M').trim();
      const price = PRODUCTS.medallion.price + METALS[engMetal].delta;
      addToBag({
        title: PRODUCTS.medallion.title,
        variant: `${METALS[engMetal].label} · Engraved "${text}"`,
        price,
        img: PRODUCTS.medallion.img
      });
    });
    syncEng();
  }

  // Silk Scroll-Reveal Observer
  const silkEls = document.querySelectorAll('[data-osilk]');
  if (silkEls.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-oreveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    silkEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) el.classList.add('is-in');
      else io.observe(el);
    });
  }

  // Build Your 3-Piece Stack Bundle (Save 20%)
  const stackSlotsEl = document.getElementById('OStackSlots');
  const stackBtn = document.getElementById('OStackAddBtn');
  function renderStack() {
    if (!stackSlotsEl || !stackBtn) return;
    let html = '';
    for (let i = 0; i < 3; i++) {
      const id = state.stack[i];
      if (id && PRODUCTS[id]) {
        const p = PRODUCTS[id];
        html += `<div class="o-slot is-filled"><img src="${p.img}" alt="${p.title}"><span>${p.title.split(' ').slice(0, 2).join(' ')}</span></div>`;
      } else {
        html += `<div class="o-slot">Slot 0${i + 1} · Pick a piece</div>`;
      }
    }
    stackSlotsEl.innerHTML = html;
    if (state.stack.length === 3) {
      const sum = state.stack.reduce((s, id) => s + PRODUCTS[id].price, 0);
      const disc = Math.round(sum * 0.8);
      stackBtn.disabled = false;
      stackBtn.textContent = `Add 3-Piece Stack — ${fmt(disc)} (Save 20%)`;
    } else {
      stackBtn.disabled = true;
      stackBtn.textContent = `Pick ${3 - state.stack.length} More to Unlock 20% Off`;
    }
  }
  document.querySelectorAll('[data-ostack-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.ostackPick;
      if (state.stack.length < 3) state.stack.push(id);
      else state.stack = [state.stack[1], state.stack[2], id];
      renderStack();
    });
  });
  stackBtn?.addEventListener('click', () => {
    if (state.stack.length < 3) return;
    const sum = state.stack.reduce((s, id) => s + PRODUCTS[id].price, 0);
    const names = state.stack.map((id) => PRODUCTS[id].title.split(' ')[0]).join(' + ');
    addToBag({
      title: 'Custom 3-Piece Gold Stack (20% Off)',
      variant: names,
      price: Math.round(sum * 0.8),
      img: PRODUCTS[state.stack[0]].img
    });
    state.stack = [];
    renderStack();
  });
  renderStack();

  // Luxury Palette & Custom Font Studio
  const PALETTES = {
    alabaster: { bg: '#faf6f0', surf: '#f1e9dc', card: '#ffffff', ink: '#1e1611', muted: '#65574a', acc: '#9a7234', btnBg: '#1e1611', btnInk: '#faf6f0' },
    noir: { bg: '#12100e', surf: '#1d1915', card: '#191613', ink: '#f6efe4', muted: '#b5a998', acc: '#d4af68', btnBg: '#d4af68', btnInk: '#12100e' },
    rose: { bg: '#fcf6f4', surf: '#f5e7e3', card: '#ffffff', ink: '#261717', muted: '#755b5b', acc: '#b16464', btnBg: '#261717', btnInk: '#fcf6f4' },
    olive: { bg: '#f5f5ef', surf: '#e8e8dc', card: '#ffffff', ink: '#1b2016', muted: '#596150', acc: '#6b7748', btnBg: '#1b2016', btnInk: '#f5f5ef' }
  };
  const studioBtn = document.getElementById('OStudioBtn');
  const studioPanel = document.getElementById('OStudioPanel');
  studioBtn?.addEventListener('click', () => studioPanel?.classList.toggle('is-open'));
  document.querySelectorAll('[data-opal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PALETTES[btn.dataset.opal];
      if (!p) return;
      document.querySelectorAll('[data-opal]').forEach((x) => x.classList.toggle('is-active', x === btn));
      const r = document.documentElement.style;
      r.setProperty('--o-bg', p.bg);
      r.setProperty('--o-surface', p.surf);
      r.setProperty('--o-card', p.card);
      r.setProperty('--o-ink', p.ink);
      r.setProperty('--o-muted', p.muted);
      r.setProperty('--o-accent', p.acc);
      r.setProperty('--o-btn-bg', p.btnBg);
      r.setProperty('--o-btn-ink', p.btnInk);
    });
  });
  document.getElementById('OFontUpload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const face = new FontFace('OreaCustomFont', `url(${url})`);
    face.load().then((loaded) => {
      document.fonts.add(loaded);
      document.documentElement.style.setProperty('--o-font-display', `'OreaCustomFont', serif`);
    });
  });

  // Global delegated click handlers
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-obag-open]')) openEl(bagDrawer);
    if (e.target.closest('[data-obag-close]')) closeEl(bagDrawer);
    if (e.target.closest('[data-owish-open]')) openEl(wishDrawer);
    if (e.target.closest('[data-owish-close]')) closeEl(wishDrawer);
    if (e.target.closest('[data-omob-open]')) openEl(mobNav);
    if (e.target.closest('[data-omob-close]')) closeEl(mobNav);
    if (e.target.closest('[data-osize-open]')) openEl(sizeModal);
    if (e.target.closest('[data-osize-close]')) closeEl(sizeModal);

    const qtyBtn = e.target.closest('[data-oqty]');
    if (qtyBtn) {
      const [i, d] = qtyBtn.dataset.oqty.split(':').map(Number);
      state.bag[i].qty += d;
      if (state.bag[i].qty <= 0) state.bag.splice(i, 1);
      save(); renderBag();
    }

    const wBtn = e.target.closest('[data-owish-toggle]');
    if (wBtn) {
      const id = wBtn.dataset.owishToggle;
      if (state.wish.includes(id)) state.wish = state.wish.filter((x) => x !== id);
      else state.wish.push(id);
      save(); renderWish();
    }

    const addId = e.target.closest('[data-oadd-id]');
    if (addId) {
      const p = PRODUCTS[addId.dataset.oaddId];
      if (p) { closeEl(wishDrawer); addToBag({ title: p.title, variant: '18k Gold Vermeil', price: p.price, img: p.img }); }
    }

    const up = e.target.closest('[data-oupsell]');
    if (up) {
      addToBag({ title: up.dataset.oupsell, variant: 'Velvet Studio Essential', price: Number(up.dataset.oprice), img: up.dataset.oimg });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeEl(bagDrawer); closeEl(wishDrawer); closeEl(mobNav); closeEl(sizeModal); }
  });

  renderBag();
  renderWish();
})();
