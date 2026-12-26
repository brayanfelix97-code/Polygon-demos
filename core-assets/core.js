/* CORE — Monochrome Luxury Pilates Studio & Activewear Storefront Engine */
(function () {
  const PRODUCTS = {
    bodysuit: {
      id: 'bodysuit', title: 'Sculpt Studio Unitard', cat: 'Activewear', price: 9800,
      img: 'core-demo-images/c6-calm-studio.jpg',
      meta: 'Matte Four-Way Interlock · Second-Skin Fit',
      desc: 'Architectural square-neck Pilates unitard cut from opaque matte jersey with zero front seams and stay-put studio straps.'
    },
    joggers: {
      id: 'joggers', title: 'Atelier Studio Jogger', cat: 'Activewear', price: 11200,
      img: 'core-demo-images/c1-black-mat.jpg',
      meta: 'Heavyweight Organic Cotton-Modal · Jet Black',
      desc: 'Tapered post-reformer studio pant tailored in breathable organic cotton-modal with refined ankle cuffs.'
    },
    mat: {
      id: 'mat', title: 'Architectural 5mm Studio Mat', cat: 'Studio Gear', price: 11800,
      img: 'core-demo-images/c10-modern-studio.jpg',
      meta: 'Natural Tree Rubber · Non-Slip Matte Finish',
      desc: 'Dense 5mm architectural studio mat engineered for joint stability, zero curl edges, and effortless alignment.'
    },
    socks: {
      id: 'socks', title: 'Monochrome Grip Sock Trio', cat: 'Studio Gear', price: 4200,
      img: 'core-demo-images/c2-studio-pose.jpg',
      meta: 'Combed Organic Cotton · Architectural Silicone Grip',
      desc: 'Three pairs of minimalist ribbed Pilates grip socks in Jet Black, Gallery White, and Slate Mist.'
    },
    setflow: {
      id: 'setflow', title: 'Reformer Compression Set', cat: 'Activewear', price: 14800,
      img: 'core-demo-images/c5-sunlit.jpg',
      meta: 'Sculpt Bra + High-Rise Legging · 15% Set Value',
      desc: 'Matched high-compression studio bra and full-length legging designed for reformer alignment and breath control.'
    },
    ballkit: {
      id: 'ballkit', title: 'CORE Precision Ball & Band Kit', cat: 'Studio Gear', price: 5400,
      img: 'core-demo-images/c7-stretch-gym.jpg',
      meta: '9" Soft-Touch Pilates Ball + 3 Fabric Bands',
      desc: 'Studio-grade stability ball paired with three woven resistance bands in a stark black canvas carry pouch.'
    }
  };
  window.CORE_PRODUCTS = PRODUCTS;

  const state = {
    bag: JSON.parse(localStorage.getItem('core_bag') || '[]')
  };
  const fmt = (c) => '$' + (c / 100).toFixed(2);
  const save = () => localStorage.setItem('core_bag', JSON.stringify(state.bag));

  // Morphing nav on scroll
  const nav = document.getElementById('CoreNav');
  if (nav && !nav.classList.contains('c-nav--solid')) {
    const syncNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', syncNav, { passive: true });
    syncNav();
  }

  // Smooth scroll reveal
  const reveals = document.querySelectorAll('.c-reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add('is-in');
      else io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // Drawers
  const bagDrawer = document.getElementById('CBagDrawer');
  const mobDrawer = document.getElementById('CMobDrawer');
  const openEl = (el) => { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } };
  const closeEl = (el) => { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } };

  function renderBag() {
    const count = state.bag.reduce((s, i) => s + i.qty, 0);
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    document.querySelectorAll('[data-cbag-count]').forEach((e) => (e.textContent = count));
    const sub = document.getElementById('CBagSub');
    const txt = document.getElementById('CShipTxt');
    const fill = document.getElementById('CShipFill');
    const list = document.getElementById('CBagItems');
    if (sub) sub.textContent = fmt(total);
    if (txt && fill) {
      const thresh = 15000;
      if (total >= thresh) {
        txt.innerHTML = '✓ <strong>Complimentary Express Shipping + Studio Grip Socks</strong> Unlocked';
        fill.style.setProperty('--p', '1');
      } else {
        txt.innerHTML = `Add <strong>${fmt(thresh - total)}</strong> for Complimentary Express Shipping`;
        fill.style.setProperty('--p', String(Math.min(1, total / thresh)));
      }
    }
    if (!list) return;
    if (!state.bag.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--c-muted);padding:38px 0;">Your CORE studio bag is empty.</p>';
      return;
    }
    list.innerHTML = state.bag.map((it, idx) => `
      <div class="c-citem">
        <img src="${it.img}" alt="${it.title}" class="c-mono">
        <div style="flex:1;display:flex;flex-direction:column;gap:4px;">
          <strong style="font-family:var(--c-font-display);font-size:18px;line-height:1.15;">${it.title}</strong>
          <span style="font-size:12px;color:var(--c-muted);">${it.variant}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
            <div class="c-qty">
              <button type="button" data-cqty="${idx}:-1">−</button>
              <span>${it.qty}</span>
              <button type="button" data-cqty="${idx}:1">+</button>
            </div>
            <strong>${fmt(it.price * it.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('');
  }

  function addToBag(item) {
    const ex = state.bag.find((x) => x.title === item.title && x.variant === item.variant);
    if (ex) ex.qty += (item.qty || 1);
    else state.bag.push({ ...item, qty: item.qty || 1 });
    save(); renderBag(); openEl(bagDrawer);
  }
  window.CORE_ADD = addToBag;

  // Product card size selector + add
  document.querySelectorAll('[data-cprod]').forEach((card) => {
    const id = card.dataset.cprod;
    const p = PRODUCTS[id]; if (!p) return;
    let sz = card.querySelector('.c-sz.is-active')?.dataset.csz || 'S';
    card.querySelectorAll('[data-csz]').forEach((b) => {
      b.addEventListener('click', () => {
        sz = b.dataset.csz;
        card.querySelectorAll('[data-csz]').forEach((x) => x.classList.toggle('is-active', x === b));
      });
    });
    card.querySelector('[data-cprod-add]')?.addEventListener('click', () => {
      addToBag({ title: p.title, variant: `Size ${sz}`, price: p.price, img: p.img });
    });
  });

  // Membership passes & class packs add to Shopify cart
  document.querySelectorAll('[data-cpass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToBag({
        title: btn.dataset.cpass,
        variant: btn.dataset.cmeta || 'CORE Studio Membership',
        price: Number(btn.dataset.cprice),
        img: 'core-demo-images/c10-modern-studio.jpg'
      });
    });
  });

  // Concierge form
  document.getElementById('CoreContactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const st = document.getElementById('CoreFormStatus');
    if (st) {
      st.style.display = 'block';
      st.textContent = '✓ Inquiry received. Our studio director will reply within 2 hours with available reformer times.';
    }
  });

  // 4 Curated Color Palettes + Classic Black & White Monochrome Mode
  const PALETTES = {
    terracotta: {
      ink: '#171311', bg: '#faf7f2', mist: '#f1ebe2', card: '#ffffff', muted: '#665c55',
      acc: '#a64b37', accInk: '#ffffff', invBg: '#1c1512', invInk: '#faf7f2',
      photo: 'contrast(1.03) saturate(1.02)', hero: 'brightness(0.64) contrast(1.06)', mobHero: 'contrast(1.03) saturate(1.02)'
    },
    bw: {
      ink: '#0a0a0a', bg: '#ffffff', mist: '#f7f7f7', card: '#ffffff', muted: '#666666',
      acc: '#0a0a0a', accInk: '#ffffff', invBg: '#0a0a0a', invInk: '#ffffff',
      photo: 'grayscale(100%) contrast(1.08)', hero: 'grayscale(100%) contrast(1.1) brightness(0.62)', mobHero: 'grayscale(100%) contrast(1.08)'
    },
    rose: {
      ink: '#241419', bg: '#fcf7f8', mist: '#f5e8eb', card: '#ffffff', muted: '#705860',
      acc: '#9d435a', accInk: '#ffffff', invBg: '#2b141c', invInk: '#fcf7f8',
      photo: 'contrast(1.02) saturate(1.04)', hero: 'brightness(0.66) saturate(0.95)', mobHero: 'contrast(1.02) saturate(1.04)'
    },
    sage: {
      ink: '#15221a', bg: '#f6f7f2', mist: '#e9efe5', card: '#ffffff', muted: '#55655a',
      acc: '#456649', accInk: '#ffffff', invBg: '#15221a', invInk: '#f6f7f2',
      photo: 'contrast(1.03) saturate(0.98)', hero: 'brightness(0.64) contrast(1.05)', mobHero: 'contrast(1.03) saturate(0.98)'
    }
  };
  document.getElementById('CStudioBtn')?.addEventListener('click', () => document.getElementById('CStudioPanel')?.classList.toggle('is-open'));
  document.querySelectorAll('[data-cpal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PALETTES[btn.dataset.cpal]; if (!p) return;
      document.querySelectorAll('[data-cpal]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const r = document.documentElement.style;
      r.setProperty('--c-ink', p.ink);
      r.setProperty('--c-bg', p.bg);
      r.setProperty('--c-mist', p.mist);
      r.setProperty('--c-card', p.card);
      r.setProperty('--c-muted', p.muted);
      r.setProperty('--c-accent', p.acc);
      r.setProperty('--c-accent-ink', p.accInk);
      r.setProperty('--c-inv-bg', p.invBg);
      r.setProperty('--c-inv-ink', p.invInk);
      r.setProperty('--c-photo-filter', p.photo);
      r.setProperty('--c-hero-filter', p.hero);
      r.setProperty('--c-hero-mob-filter', p.mobHero);
    });
  });
  document.getElementById('CFontUpload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const face = new FontFace('CoreCustom', `url(${URL.createObjectURL(file)})`);
    face.load().then((l) => { document.fonts.add(l); document.documentElement.style.setProperty('--c-font-display', `'CoreCustom', serif`); });
  });

  // Delegated clicks
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cbag-open]')) openEl(bagDrawer);
    if (e.target.closest('[data-cbag-close]')) closeEl(bagDrawer);
    if (e.target.closest('[data-cmob-open]')) openEl(mobDrawer);
    if (e.target.closest('[data-cmob-close]')) closeEl(mobDrawer);

    const qtyBtn = e.target.closest('[data-cqty]');
    if (qtyBtn) {
      const [i, d] = qtyBtn.dataset.cqty.split(':').map(Number);
      state.bag[i].qty += d;
      if (state.bag[i].qty <= 0) state.bag.splice(i, 1);
      save(); renderBag();
    }
    const addId = e.target.closest('[data-cadd-id]');
    if (addId && PRODUCTS[addId.dataset.caddId]) {
      const p = PRODUCTS[addId.dataset.caddId];
      addToBag({ title: p.title, variant: 'Size S', price: p.price, img: p.img });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeEl(bagDrawer); closeEl(mobDrawer); }
  });

  renderBag();
})();
