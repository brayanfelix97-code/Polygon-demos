/* VERDA 2.0 Interactive Wellness DTC Engine */
(function () {
  const PRODUCTS = {
    greens: { id: 'greens', title: 'Daily Matcha Greens+', price: 6400, img: 'verda-demo-images/tub-matcha.jpg', tag: 'Subscribe 20% Off', desc: 'Ceremonial Uji matcha, KSM-66 ashwagandha, L-theanine & organic spirulina for calm, crash-free daily focus.' },
    yuzu: { id: 'yuzu', title: 'Yuzu Hydration Electrolytes', price: 4200, img: 'verda-demo-images/tub-citrus.jpg', tag: 'Zero Sugar', desc: 'Clean sodium-potassium-magnesium hydration infused with real Japanese yuzu citrus for cellular energy.' },
    sleep: { id: 'sleep', title: 'Deep Sleep Magnesium+', price: 4800, img: 'verda-demo-images/capsules.jpg', tag: 'Sleepmaxing', desc: '250mg chelated magnesium glycinate, apigenin & tart cherry softgels for deeper REM recovery.' },
    starter: { id: 'starter', title: 'Complete Morning Ritual Kit', price: 9800, img: 'verda-demo-images/shaker-kit.jpg', tag: 'Save $28', desc: '30-day Daily Matcha Greens+ canister, borosilicate glass shaker bottle, and stainless precision scoop.' }
  };
  window.VERDA_PRODUCTS = PRODUCTS;

  const FLAVORS = {
    matcha: { name: 'Ceremonial Matcha', img: 'verda-demo-images/tub-matcha.jpg', note: 'Smooth umami Uji matcha with subtle vanilla' },
    citrus: { name: 'Yuzu Citrus', img: 'verda-demo-images/tub-citrus.jpg', note: 'Bright crisp Japanese yuzu & Meyer lemon' },
    kit: { name: 'Matcha + Glass Shaker', img: 'verda-demo-images/shaker-kit.jpg', note: 'Includes borosilicate shaker & steel scoop' }
  };

  const INGREDIENTS = {
    ashwa: { name: 'KSM-66® Ashwagandha', dose: '300 mg', num: 300, gauge: 0.94, dv: 'Clinically Validated', source: 'Organic Root-Only Extract (Rajasthan, India)', desc: 'Full-spectrum root extract shown in double-blind trials to lower perceived stress and balance afternoon cortisol without drowsiness.' },
    theanine: { name: 'Suntheanine® L-Theanine', dose: '200 mg', num: 200, gauge: 0.98, dv: '2:1 Ratio w/ Matcha', source: 'Fermented Green Tea Amino Acid (Kyoto, Japan)', desc: 'Promotes alpha brain-wave calm focus and eliminates caffeine jitters for 6+ hours of smooth cognitive flow.' },
    spirulina: { name: 'Organic Spirulina & Chlorella', dose: '1,500 mg', num: 1500, gauge: 0.90, dv: 'Trace Mineral Dense', source: 'Closed-Tank Freshwater Microalgae', desc: 'Cold-dried phytonutrient greens rich in chlorophyll, B-vitamins, and bioavailable plant micronutrients.' },
    mag: { name: 'Magnesium Glycinate', dose: '250 mg', num: 250, gauge: 0.96, dv: '60% Daily Value', source: '100% Chelated · Zero Oxide Fillers', desc: 'Gentle, high-absorption magnesium supporting nervous system calm, muscle recovery, and restorative deep sleep.' }
  };

  const state = {
    bag: JSON.parse(localStorage.getItem('verda_bag') || '[]'),
    wish: JSON.parse(localStorage.getItem('verda_wish') || '["greens"]'),
    plan: 'sub',
    tier: 1,
    flavor: 'matcha',
    cadence: 'Every 30 Days'
  };

  const fmt = (c) => '$' + (c / 100).toFixed(2);
  const save = () => {
    localStorage.setItem('verda_bag', JSON.stringify(state.bag));
    localStorage.setItem('verda_wish', JSON.stringify(state.wish));
  };

  const bagDrawer = document.getElementById('VBagDrawer');
  const wishDrawer = document.getElementById('VWishDrawer');
  const mobDrawer = document.getElementById('VMobDrawer');
  const fdaModal = document.getElementById('VFdaModal');
  const openEl = (el) => { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } };
  const closeEl = (el) => { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } };

  function renderBag() {
    const count = state.bag.reduce((s, i) => s + i.qty, 0);
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    document.querySelectorAll('[data-vbag-count]').forEach((e) => (e.textContent = count));
    const sub = document.getElementById('VBagSub');
    const txt = document.getElementById('VShipTxt');
    const fill = document.getElementById('VShipFill');
    const list = document.getElementById('VBagItems');
    if (sub) sub.textContent = fmt(total);
    if (txt && fill) {
      if (total >= 7500) {
        txt.innerHTML = '✓ <strong>Free Express Shipping + Free Glass Shaker</strong> Unlocked!';
        fill.style.setProperty('--p', '1');
      } else {
        txt.innerHTML = 'Add <strong>' + fmt(7500 - total) + '</strong> more for Free Shipping + Free Shaker';
        fill.style.setProperty('--p', String(Math.min(1, total / 7500)));
      }
    }
    if (!list) return;
    if (!state.bag.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--v-muted);padding:34px 0;">Your wellness cart is empty.</p>';
      return;
    }
    list.innerHTML = state.bag.map((it, idx) => `
      <div class="v-citem">
        <img src="${it.img}" alt="${it.title}">
        <div style="flex:1;display:flex;flex-direction:column;gap:4px;">
          <strong style="font-family:var(--v-font-display);font-size:18px;">${it.title}</strong>
          <span style="font-size:12px;color:var(--v-muted);">${it.variant}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
            <div class="v-qty">
              <button type="button" data-vqty="${idx}:-1">−</button>
              <span>${it.qty}</span>
              <button type="button" data-vqty="${idx}:1">+</button>
            </div>
            <strong>${fmt(it.price * it.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderWish() {
    document.querySelectorAll('[data-vwish-count]').forEach((e) => (e.textContent = state.wish.length));
    document.querySelectorAll('[data-vwish-toggle]').forEach((b) => {
      const saved = state.wish.includes(b.dataset.vwishToggle);
      b.classList.toggle('is-saved', saved);
      b.textContent = saved ? '♥' : '♡';
    });
    const list = document.getElementById('VWishItems');
    if (!list) return;
    list.innerHTML = state.wish.length ? state.wish.map((id) => {
      const p = PRODUCTS[id];
      if (!p) return '';
      return `<div class="v-citem"><img src="${p.img}" alt="${p.title}"><div style="flex:1;display:flex;flex-direction:column;gap:6px;"><strong style="font-family:var(--v-font-display);font-size:18px;">${p.title}</strong><span style="font-weight:700;">${fmt(p.price)}</span><button type="button" class="v-btn v-btn--pri" style="min-height:36px;padding:0 14px;font-size:12px;" data-vadd-id="${p.id}">Add to Cart</button></div></div>`;
    }).join('') : '<p style="text-align:center;color:var(--v-muted);padding:34px 0;">No saved formulas yet.</p>';
  }

  function addBag(item) {
    const f = state.bag.find((x) => x.title === item.title && x.variant === item.variant);
    if (f) f.qty += (item.qty || 1);
    else state.bag.push({ ...item, qty: item.qty || 1 });
    save(); renderBag(); openEl(bagDrawer);
  }
  window.VERDA_ADD = addBag;

  // Flagship Buy-Box (Subscribe vs One-Time + Supply Tier + Flavor)
  const buyImg = document.getElementById('VBuyImg');
  const buyBtn = document.getElementById('VBuyAddBtn');
  const subPriceEl = document.getElementById('VSubPrice');
  const otpPriceEl = document.getElementById('VOtpPrice');
  const flavNote = document.getElementById('VFlavorNote');
  const cadSel = document.getElementById('VCadence');

  function syncBuyBox() {
    if (!buyBtn) return;
    const base = 6400;
    const tierDisc = state.tier === 3 ? 0.75 : state.tier === 2 ? 0.85 : 1.0;
    const otpTotal = Math.round(base * state.tier * tierDisc);
    const subTotal = Math.round(otpTotal * 0.8);
    if (subPriceEl) subPriceEl.textContent = fmt(subTotal);
    if (otpPriceEl) otpPriceEl.textContent = fmt(otpTotal);
    const finalPrice = state.plan === 'sub' ? subTotal : otpTotal;
    const label = state.plan === 'sub' ? `Start Ritual — ${fmt(finalPrice)}` : `Add One-Time — ${fmt(finalPrice)}`;
    buyBtn.textContent = label;
    const fl = FLAVORS[state.flavor];
    if (buyImg && fl) buyImg.src = fl.img;
    if (flavNote && fl) flavNote.textContent = fl.note;
  }

  function popPrice(el) {
    if (!el) return;
    el.classList.remove('is-price-pop');
    void el.offsetWidth;
    el.classList.add('is-price-pop');
  }

  document.querySelectorAll('[data-vflav]').forEach((b) => b.addEventListener('click', () => {
    state.flavor = b.dataset.vflav;
    document.querySelectorAll('[data-vflav]').forEach((x) => x.classList.toggle('is-active', x === b));
    syncBuyBox();
    if (buyImg) {
      buyImg.classList.remove('is-swap');
      void buyImg.offsetWidth;
      buyImg.classList.add('is-swap');
    }
  }));
  document.querySelectorAll('[data-vtier]').forEach((b) => b.addEventListener('click', () => {
    state.tier = Number(b.dataset.vtier);
    document.querySelectorAll('[data-vtier]').forEach((x) => x.classList.toggle('is-active', x === b));
    syncBuyBox();
    popPrice(subPriceEl); popPrice(otpPriceEl);
  }));
  document.querySelectorAll('[data-vplan]').forEach((b) => b.addEventListener('click', () => {
    state.plan = b.dataset.vplan;
    document.querySelectorAll('[data-vplan]').forEach((x) => x.classList.toggle('is-active', x === b));
    syncBuyBox();
    popPrice(buyBtn);
  }));
  cadSel?.addEventListener('change', (e) => { state.cadence = e.target.value; });
  buyBtn?.addEventListener('click', () => {
    const base = 6400;
    const tierDisc = state.tier === 3 ? 0.75 : state.tier === 2 ? 0.85 : 1.0;
    const otpTotal = Math.round(base * state.tier * tierDisc);
    const price = state.plan === 'sub' ? Math.round(otpTotal * 0.8) : otpTotal;
    const fl = FLAVORS[state.flavor];
    const prevTxt = buyBtn.textContent;
    buyBtn.textContent = '✓ Added to Ritual';
    setTimeout(() => { buyBtn.textContent = prevTxt; }, 900);
    addBag({
      title: `Daily Matcha Greens+ (${state.tier * 30}-Day Supply)`,
      variant: `${fl.name} · ${state.plan === 'sub' ? `Subscribe (${state.cadence})` : 'One-Time'}`,
      price,
      img: fl.img
    });
  });
  syncBuyBox();

  // Clinical Ingredient Explorer with Live Milligram Counter + Bioavailability Gauge
  function countMg(el, target) {
    const t0 = performance.now();
    const dur = 380;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = val.toLocaleString() + ' mg';
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  document.querySelectorAll('[data-ving]').forEach((b) => b.addEventListener('click', () => {
    const ing = INGREDIENTS[b.dataset.ving];
    if (!ing) return;
    document.querySelectorAll('[data-ving]').forEach((x) => x.classList.toggle('is-active', x === b));
    document.getElementById('VIngName').textContent = ing.name;
    countMg(document.getElementById('VIngDose'), ing.num);
    document.getElementById('VIngDv').textContent = ing.dv;
    document.getElementById('VIngSource').textContent = ing.source;
    document.getElementById('VIngDesc').textContent = ing.desc;
    const gauge = document.getElementById('VIngGauge');
    if (gauge) gauge.style.setProperty('--g', String(ing.gauge));
  }));

  // Botanical Spring Scroll-Reveal Observer
  const popEls = document.querySelectorAll('[data-vpop]');
  if (popEls.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-vreveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
    popEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) el.classList.add('is-in');
      else io.observe(el);
    });
  }

  // 4 Live Wellness Palettes + Custom Font Studio
  const PALS = {
    forest: { bg: '#f5f6f0', surf: '#e9ece0', forest: '#113322', ink: '#0d1f16', lime: '#c7f268', limeInk: '#0d1f16' },
    citrus: { bg: '#faf8f2', surf: '#f2ece0', forest: '#233018', ink: '#182111', lime: '#ffd447', limeInk: '#182111' },
    espresso: { bg: '#f7f4ef', surf: '#ebe5dc', forest: '#2c1e16', ink: '#1c120d', lime: '#e5b887', limeInk: '#1c120d' },
    berry: { bg: '#f9f5f7', surf: '#f0e6ec', forest: '#3a162b', ink: '#220c19', lime: '#ff9ec7', limeInk: '#220c19' }
  };
  document.getElementById('VStudioBtn')?.addEventListener('click', () => {
    document.getElementById('VStudioPanel')?.classList.toggle('is-open');
  });
  document.querySelectorAll('[data-vpal]').forEach((b) => b.addEventListener('click', () => {
    const p = PALS[b.dataset.vpal];
    if (!p) return;
    document.querySelectorAll('[data-vpal]').forEach((x) => x.classList.toggle('is-active', x === b));
    const r = document.documentElement.style;
    r.setProperty('--v-bg', p.bg);
    r.setProperty('--v-surf', p.surf);
    r.setProperty('--v-forest', p.forest);
    r.setProperty('--v-ink', p.ink);
    r.setProperty('--v-lime', p.lime);
    r.setProperty('--v-lime-ink', p.limeInk);
  }));
  document.getElementById('VFontUpload')?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const face = new FontFace('VerdaCustomFont', `url(${URL.createObjectURL(f)})`);
    face.load().then((l) => { document.fonts.add(l); document.documentElement.style.setProperty('--v-font-display', `'VerdaCustomFont', serif`); });
  });

  // Delegated events
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-vbag-open]')) openEl(bagDrawer);
    if (e.target.closest('[data-vbag-close]')) closeEl(bagDrawer);
    if (e.target.closest('[data-vwish-open]')) openEl(wishDrawer);
    if (e.target.closest('[data-vwish-close]')) closeEl(wishDrawer);
    if (e.target.closest('[data-vmob-open]')) openEl(mobDrawer);
    if (e.target.closest('[data-vmob-close]')) closeEl(mobDrawer);
    if (e.target.closest('[data-vfda-open]')) openEl(fdaModal);
    if (e.target.closest('[data-vfda-close]')) closeEl(fdaModal);

    const qb = e.target.closest('[data-vqty]');
    if (qb) {
      const [i, d] = qb.dataset.vqty.split(':').map(Number);
      state.bag[i].qty += d;
      if (state.bag[i].qty <= 0) state.bag.splice(i, 1);
      save(); renderBag();
    }
    const wb = e.target.closest('[data-vwish-toggle]');
    if (wb) {
      const id = wb.dataset.vwishToggle;
      if (state.wish.includes(id)) state.wish = state.wish.filter((x) => x !== id);
      else state.wish.push(id);
      save(); renderWish();
    }
    const ab = e.target.closest('[data-vadd-id]');
    if (ab) {
      const p = PRODUCTS[ab.dataset.vaddId];
      if (p) { closeEl(wishDrawer); addBag({ title: p.title, variant: '30-Day Supply · Subscribe 20% Off', price: Math.round(p.price * 0.8), img: p.img }); }
    }
    const up = e.target.closest('[data-vupsell]');
    if (up) {
      addBag({ title: up.dataset.vupsell, variant: '7-Pack Travel Sachets', price: Number(up.dataset.vprice), img: up.dataset.vimg });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeEl(bagDrawer); closeEl(wishDrawer); closeEl(mobDrawer); closeEl(fdaModal); }
  });

  renderBag();
  renderWish();
})();
