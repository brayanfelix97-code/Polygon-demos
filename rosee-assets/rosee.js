/* ==========================================================================
   ROSÉE 2.0 — Interactive Clothing Storefront Engine
   Powers: Rotating Announcement Bar, Mega Menu, Fade Hero + Custom Font Upload,
   Wishlist Drawer, Slide-Out Cart Drawer, Free Shipping Progress Bar,
   Confetti Add-to-Cart Physics, Live Inventory Status, Personalization Fields,
   Countdown Launch Timer, Reviews Slider, Upsells
   ========================================================================== */

(function () {
  const FREE_SHIP_THRESHOLD = 150;

  window.ROSEE_PRODUCTS = [
    {
      id: 'silk-slip',
      title: 'Céleste Bias Silk Slip Dress',
      category: 'dresses',
      tag: 'Bestseller',
      price: 168,
      img: 'rosee-demo-images/prod-silk-dress.jpg',
      altImg: 'rosee-demo-images/hero-slide-1.jpg',
      fabric: '100% 22-Momme Mulberry Silk · Dusty Blush',
      desc: 'Cut on a fluid 45-degree bias with a softly draped cowl neckline and adjustable silk rouleau straps. Moves like liquid rose satin from gallery brunch to candlelit evening.',
      stockBySize: {
        XS: { count: 4, label: 'In stock · Ships in 24h', low: false },
        S: { count: 2, label: 'Only 2 left in S · Selling fast', low: true },
        M: { count: 5, label: 'In stock · Ships in 24h', low: false },
        L: { count: 3, label: 'Only 3 left in L · Low stock', low: true }
      }
    },
    {
      id: 'linen-blazer',
      title: 'Margaux Tailored Linen Blazer',
      category: 'tailoring',
      tag: 'New Drop',
      price: 215,
      img: 'rosee-demo-images/prod-linen-blazer.jpg',
      altImg: 'rosee-demo-images/hero-slide-2.jpg',
      fabric: 'Belgian Flax Linen · Rose Beige',
      desc: 'Relaxed architectural shoulders paired with a subtly cinched waist and horn-style buttons. Lined in breathable ivory cupro for crisp three-season layering.',
      stockBySize: {
        XS: { count: 2, label: 'Only 2 left in XS · Low stock', low: true },
        S: { count: 6, label: 'In stock · Ships in 24h', low: false },
        M: { count: 3, label: 'Only 3 left in M · Selling fast', low: true },
        L: { count: 4, label: 'In stock · Ships in 24h', low: false }
      }
    },
    {
      id: 'cashmere-set',
      title: 'Élodie Cashmere Wrap Cardigan',
      category: 'knitwear',
      tag: 'Monogram Ready',
      price: 184,
      img: 'rosee-demo-images/prod-cashmere-set.jpg',
      altImg: 'rosee-demo-images/hero-slide-3.jpg',
      fabric: 'Grade-A Inner Mongolian Cashmere · Ballet Pink',
      desc: 'Featherlight ribbed ballet wrap finished with iridescent mother-of-pearl buttons and complimentary tonal monogram embroidery at the cuff.',
      stockBySize: {
        XS: { count: 3, label: 'Only 3 left in XS · Low stock', low: true },
        S: { count: 1, label: 'Only 1 left in S · Almost gone', low: true },
        M: { count: 5, label: 'In stock · Ships in 24h', low: false },
        L: { count: 4, label: 'In stock · Ships in 24h', low: false }
      }
    },
    {
      id: 'atelier-bag',
      title: 'Sérène Calfskin Mini Tote & Heels',
      category: 'accessories',
      tag: 'Limited Capsule',
      price: 142,
      img: 'rosee-demo-images/prod-tote-heels.jpg',
      altImg: 'rosee-demo-images/banner-capsule.jpg',
      fabric: 'Supple Italian Calfskin · Blush Nude',
      desc: 'Structured architectural mini top-handle silhouette with brushed gold hardware and detachable crossbody strap. Monogram embossing available.',
      stockBySize: {
        XS: { count: 6, label: 'One Size · Ready to ship', low: false },
        S: { count: 3, label: 'Only 3 left · Limited batch', low: true },
        M: { count: 3, label: 'Only 3 left · Limited batch', low: true },
        L: { count: 6, label: 'One Size · Ready to ship', low: false }
      }
    }
  ];

  let cart = JSON.parse(localStorage.getItem('rosee_cart_v2') || '[]');
  let wishlist = JSON.parse(localStorage.getItem('rosee_wish_v2') || '["silk-slip"]');

  function saveState() {
    localStorage.setItem('rosee_cart_v2', JSON.stringify(cart));
    localStorage.setItem('rosee_wish_v2', JSON.stringify(wishlist));
  }

  /* ========================================================================
     Confetti Add-to-Cart Canvas Animation
     ======================================================================== */
  function fireConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let canvas = document.getElementById('RConfettiCanvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'RConfettiCanvas';
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#e9d4ce', '#a85d5a', '#dfc7be', '#181314', '#d9b382', '#ffffff'];
    const originX = window.innerWidth - 120;
    const originY = 90;
    const particles = Array.from({ length: 68 }, () => {
      const angle = Math.PI * 0.65 + (Math.random() - 0.5) * 1.4;
      const speed = 4.5 + Math.random() * 9.5;
      return {
        x: originX + (Math.random() - 0.5) * 80,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      };
    });

    function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.015;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    requestAnimationFrame(frame);
  }

  /* ========================================================================
     Cart & Wishlist State Actions
     ======================================================================== */
  window.ROSEE = {
    addToCart(productId, size = 'S', personalization = null, openAfter = true) {
      const prod = window.ROSEE_PRODUCTS.find((p) => p.id === productId) || window.ROSEE_PRODUCTS[0];
      const key = `${prod.id}__${size}__${personalization ? JSON.stringify(personalization) : ''}`;
      const existing = cart.find((c) => c.key === key);
      if (existing) existing.qty += 1;
      else {
        cart.push({
          key,
          id: prod.id,
          title: prod.title,
          price: prod.price,
          img: prod.img,
          size,
          personalization,
          qty: 1
        });
      }
      saveState();
      renderCart();
      fireConfetti();
      if (openAfter) openDrawer('RCartDrawer');
    },
    toggleWishlist(productId) {
      const idx = wishlist.indexOf(productId);
      if (idx >= 0) wishlist.splice(idx, 1);
      else wishlist.push(productId);
      saveState();
      syncWishlistUI();
    },
    openCart() { openDrawer('RCartDrawer'); },
    openWishlist() { openDrawer('RWishDrawer'); },
    closeAllDrawers
  };

  function openDrawer(id) {
    closeAllDrawers();
    const el = document.getElementById(id);
    const bd = document.getElementById('RBackdrop');
    if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); }
    if (bd) bd.classList.add('is-open');
  }
  function closeAllDrawers() {
    document.querySelectorAll('.r-drawer, .r-mobnav').forEach((d) => {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
    const bd = document.getElementById('RBackdrop');
    if (bd) bd.classList.remove('is-open');
  }

  function renderCart() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = count; });

    // Free Shipping Progress Bar
    const shipBar = document.getElementById('RShipBar');
    const shipTxt = document.getElementById('RShipTxt');
    const shipFill = document.getElementById('RShipFill');
    if (shipBar && shipTxt && shipFill) {
      const pct = Math.min(1, sub / FREE_SHIP_THRESHOLD);
      shipFill.style.transform = `scaleX(${pct})`;
      if (sub >= FREE_SHIP_THRESHOLD) {
        shipBar.classList.add('is-unlocked');
        shipTxt.innerHTML = '✦ You unlocked <strong>Complimentary Express Shipping</strong>!';
      } else {
        shipBar.classList.remove('is-unlocked');
        const rem = Math.max(0, FREE_SHIP_THRESHOLD - sub);
        shipTxt.innerHTML = `Add <strong>$${rem.toFixed(0)}</strong> more for <strong>Free Express Shipping</strong> ($${FREE_SHIP_THRESHOLD}+)`;
      }
    }

    const body = document.getElementById('RCartItems');
    const subEl = document.getElementById('RCartSub');
    if (subEl) subEl.textContent = `$${sub.toFixed(2)}`;
    if (!body) return;

    if (!cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:38px 12px;color:var(--r-ink-muted);">
          <p style="font-family:var(--r-display);font-size:1.35rem;color:var(--r-ink);margin:0 0 8px;">Your Atelier Bag is Empty</p>
          <p style="font-size:0.88rem;margin:0;">Tap any quick-size pill to experience the confetti add-to-bag animation.</p>
        </div>`;
    } else {
      body.innerHTML = cart.map((item, idx) => {
        const persParts = [];
        if (item.personalization?.monogram) persParts.push(`Monogram: "${item.personalization.monogram}" (${item.personalization.thread || 'Rose Gold'})`);
        if (item.personalization?.note) persParts.push(`Gift Note: ${item.personalization.note}`);
        return `
          <div class="r-cart-item">
            <div class="r-cart-item__img"><img src="${item.img}" alt="${item.title}"></div>
            <div>
              <div class="r-cart-item__top">
                <h4 class="r-cart-item__title">${item.title}</h4>
                <button type="button" data-rm="${idx}" aria-label="Remove item" style="font-size:0.8rem;color:var(--r-ink-muted);">✕</button>
              </div>
              <div class="r-cart-item__var">Size: ${item.size} · $${item.price}</div>
              ${persParts.length ? `<div class="r-cart-item__pers">${persParts.join(' · ')}</div>` : ''}
              <div class="r-cart-item__bot">
                <div class="r-qty">
                  <button type="button" data-dec="${idx}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-inc="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <strong>$${(item.price * item.qty).toFixed(2)}</strong>
              </div>
            </div>
          </div>`;
      }).join('');

      body.querySelectorAll('[data-inc]').forEach((b) => b.addEventListener('click', () => {
        cart[+b.dataset.inc].qty += 1; saveState(); renderCart();
      }));
      body.querySelectorAll('[data-dec]').forEach((b) => b.addEventListener('click', () => {
        const i = +b.dataset.dec;
        cart[i].qty -= 1;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        saveState(); renderCart();
      }));
      body.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
        cart.splice(+b.dataset.rm, 1); saveState(); renderCart();
      }));
    }

    // Cart Drawer Product Upsells (filter out items already in cart)
    const upEl = document.getElementById('RUpsellList');
    if (upEl) {
      const inCartIds = new Set(cart.map((c) => c.id));
      const picks = window.ROSEE_PRODUCTS.filter((p) => !inCartIds.has(p.id)).slice(0, 2);
      const show = picks.length ? picks : window.ROSEE_PRODUCTS.slice(2, 4);
      upEl.innerHTML = show.map((p) => `
        <div class="r-upsell">
          <img src="${p.img}" alt="${p.title}">
          <div><strong>${p.title}</strong><span>$${p.price} · Size S</span></div>
          <button type="button" data-upsell-add="${p.id}">+ Add</button>
        </div>`).join('');
      upEl.querySelectorAll('[data-upsell-add]').forEach((b) => b.addEventListener('click', () => {
        window.ROSEE.addToCart(b.dataset.upsellAdd, 'S', null, true);
      }));
    }
  }

  function syncWishlistUI() {
    document.querySelectorAll('[data-wish-count]').forEach((el) => { el.textContent = wishlist.length; });
    document.querySelectorAll('[data-wish-toggle]').forEach((btn) => {
      const saved = wishlist.includes(btn.dataset.wishToggle);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
    });
    const list = document.getElementById('RWishItems');
    if (!list) return;
    if (!wishlist.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--r-ink-muted);padding:34px 10px;">Tap the heart icon on any piece to build your personal blush wishlist.</p>';
      return;
    }
    list.innerHTML = wishlist.map((id) => {
      const p = window.ROSEE_PRODUCTS.find((x) => x.id === id);
      if (!p) return '';
      return `
        <div class="r-cart-item">
          <div class="r-cart-item__img"><img src="${p.img}" alt="${p.title}"></div>
          <div>
            <div class="r-cart-item__top">
              <h4 class="r-cart-item__title">${p.title}</h4>
              <button type="button" data-wish-rm="${p.id}" aria-label="Remove from wishlist">✕</button>
            </div>
            <div class="r-cart-item__var">$${p.price} · ${p.fabric.split('·')[0]}</div>
            <div class="r-cart-item__bot">
              <button type="button" class="r-btn r-btn--ink" style="min-height:34px;padding:0 16px;font-size:0.68rem;" data-wish-move="${p.id}">Move to Bag</button>
              <a href="rosee-product.html?item=${p.id}" style="font-size:0.76rem;text-decoration:underline;">Personalize</a>
            </div>
          </div>
        </div>`;
    }).join('');
    list.querySelectorAll('[data-wish-rm]').forEach((b) => b.addEventListener('click', () => window.ROSEE.toggleWishlist(b.dataset.wishRm)));
    list.querySelectorAll('[data-wish-move]').forEach((b) => b.addEventListener('click', () => window.ROSEE.addToCart(b.dataset.wishMove, 'S', null, true)));
  }

  /* ========================================================================
     DOM Initialization
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Rotating Announcement Bar
    const msgs = Array.from(document.querySelectorAll('.r-announce__msg'));
    if (msgs.length > 1) {
      let idx = 0;
      const showMsg = (next) => {
        msgs[idx].classList.remove('is-active');
        idx = (next + msgs.length) % msgs.length;
        msgs[idx].classList.add('is-active');
      };
      let timer = setInterval(() => showMsg(idx + 1), 4200);
      document.getElementById('RAnnPrev')?.addEventListener('click', () => { showMsg(idx - 1); });
      document.getElementById('RAnnNext')?.addEventListener('click', () => { showMsg(idx + 1); });
      const bar = document.querySelector('.r-announce');
      bar?.addEventListener('mouseenter', () => clearInterval(timer));
      bar?.addEventListener('mouseleave', () => { timer = setInterval(() => showMsg(idx + 1), 4200); });
    }

    // 2. Mega Menu with Promo Images
    const mega = document.getElementById('RMegaMenu');
    const megaTriggers = document.querySelectorAll('[data-mega-trigger]');
    if (mega && megaTriggers.length) {
      let closeTimer = null;
      const openMega = () => {
        clearTimeout(closeTimer);
        mega.classList.add('is-open');
        megaTriggers.forEach((t) => t.closest('.r-nav__item')?.classList.add('is-open'));
      };
      const scheduleClose = () => {
        closeTimer = setTimeout(() => {
          mega.classList.remove('is-open');
          megaTriggers.forEach((t) => t.closest('.r-nav__item')?.classList.remove('is-open'));
        }, 160);
      };
      megaTriggers.forEach((t) => {
        t.addEventListener('mouseenter', openMega);
        t.addEventListener('click', (e) => {
          e.preventDefault();
          if (mega.classList.contains('is-open')) scheduleClose();
          else openMega();
        });
        t.addEventListener('mouseleave', scheduleClose);
      });
      mega.addEventListener('mouseenter', openMega);
      mega.addEventListener('mouseleave', scheduleClose);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { mega.classList.remove('is-open'); closeAllDrawers(); } });
    }

    // 3. Responsive Fade Hero Banner Slider
    const slides = Array.from(document.querySelectorAll('.r-hero__slide'));
    const dots = Array.from(document.querySelectorAll('.r-hero__dot'));
    const slideMeta = document.getElementById('RHeroSlideMeta');
    const heroTitle = document.getElementById('RHeroTitle');
    const heroSub = document.getElementById('RHeroDesc');
    const slideCopy = [
      { title: 'Soft Architecture,<br><em>Blush</em> in Motion.', desc: 'Fluid mulberry silk, tailored Belgian linen & monogram-ready cashmere crafted for modern silhouettes.' },
      { title: 'Tailored Rose Linen<br>for <em>Every</em> Hour.', desc: 'Effortless Parisian suiting designed to drape cleanly from sunlit mornings through evening apertures.' },
      { title: 'Featherlight Knitwear,<br><em>Monogrammed</em> Yours.', desc: 'Grade-A ballet-pink cashmere paired with complimentary custom cuff embroidery on every piece.' }
    ];
    if (slides.length > 1) {
      let cur = 0;
      const goSlide = (n) => {
        slides[cur].classList.remove('is-active');
        dots[cur]?.classList.remove('is-active');
        cur = (n + slides.length) % slides.length;
        slides[cur].classList.add('is-active');
        dots[cur]?.classList.add('is-active');
        if (slideMeta) slideMeta.textContent = `0${cur + 1} / 0${slides.length}`;
        if (heroTitle && slideCopy[cur]) heroTitle.innerHTML = slideCopy[cur].title;
        if (heroSub && slideCopy[cur]) heroSub.textContent = slideCopy[cur].desc;
      };
      dots.forEach((d, i) => d.addEventListener('click', () => goSlide(i)));
      setInterval(() => goSlide(cur + 1), 5600);
    }

    // 4. Pinned Hero Look Quick-Add
    let pinnedSize = 'S';
    document.querySelectorAll('#RPinnedSizes .r-size-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#RPinnedSizes .r-size-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        pinnedSize = btn.dataset.size;
      });
    });
    document.getElementById('RPinnedAdd')?.addEventListener('click', () => {
      window.ROSEE.addToCart('silk-slip', pinnedSize, null, true);
    });

    // 5. Product Card Quick-Add & Category Filters
    document.querySelectorAll('.r-card').forEach((card) => {
      let chosenSize = 'S';
      card.querySelectorAll('.r-quick__sz').forEach((szBtn) => {
        szBtn.addEventListener('click', () => {
          card.querySelectorAll('.r-quick__sz').forEach((b) => b.classList.remove('is-active'));
          szBtn.classList.add('is-active');
          chosenSize = szBtn.dataset.size;
        });
      });
      card.querySelector('.r-quick__add')?.addEventListener('click', () => {
        window.ROSEE.addToCart(card.dataset.prodId, chosenSize, null, true);
      });
    });

    document.querySelectorAll('[data-filter-cat]').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-filter-cat]').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        const cat = tab.dataset.filterCat;
        document.querySelectorAll('.r-card').forEach((c) => {
          c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none';
        });
      });
    });

    // 6. Wishlist Toggles
    document.querySelectorAll('[data-wish-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => window.ROSEE.toggleWishlist(btn.dataset.wishToggle));
    });

    // 7. Drawer Triggers & Backdrop
    document.getElementById('ROpenCart')?.addEventListener('click', () => openDrawer('RCartDrawer'));
    document.getElementById('ROpenWish')?.addEventListener('click', () => openDrawer('RWishDrawer'));
    document.getElementById('RMobToggle')?.addEventListener('click', () => openDrawer('RMobNav'));
    document.querySelectorAll('[data-close-drawer]').forEach((b) => b.addEventListener('click', closeAllDrawers));
    document.getElementById('RBackdrop')?.addEventListener('click', closeAllDrawers);

    // 8. Countdown Launch Timer (Persistent 3-day rolling capsule launch)
    const timerNodes = document.querySelectorAll('[data-countdown]');
    if (timerNodes.length) {
      const targetTime = Date.now() + (2 * 86400 + 14 * 3600 + 38 * 60 + 42) * 1000;
      const tick = () => {
        const diff = Math.max(0, targetTime - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const pad = (v) => String(v).padStart(2, '0');
        document.querySelectorAll('[data-cd="d"]').forEach((n) => { n.textContent = pad(d); });
        document.querySelectorAll('[data-cd="h"]').forEach((n) => { n.textContent = pad(h); });
        document.querySelectorAll('[data-cd="m"]').forEach((n) => { n.textContent = pad(m); });
        document.querySelectorAll('[data-cd="s"]').forEach((n) => { n.textContent = pad(s); });
      };
      tick();
      setInterval(tick, 1000);
    }

    // 9. VIP 10% Off Early Access Form
    document.getElementById('RVipForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('RVipMsg');
      if (msg) msg.textContent = '✦ Welcome to the Atelier List — Use code ROSEE10 for 10% off your first order.';
      fireConfetti();
      e.target.reset();
    });

    // 10. Featured Reviews Slider Controls
    const revTrack = document.getElementById('RReviewsTrack');
    if (revTrack) {
      document.getElementById('RRevPrev')?.addEventListener('click', () => revTrack.scrollBy({ left: -380, behavior: 'smooth' }));
      document.getElementById('RRevNext')?.addEventListener('click', () => revTrack.scrollBy({ left: 380, behavior: 'smooth' }));
    }

    // 11. Live Theme Studio: Custom Font Upload + Palette Switcher
    const studioBtn = document.getElementById('RStudioBtn');
    const studioPanel = document.getElementById('RStudioPanel');
    studioBtn?.addEventListener('click', () => studioPanel?.classList.toggle('is-open'));
    document.getElementById('RStudioClose')?.addEventListener('click', () => studioPanel?.classList.remove('is-open'));

    document.querySelectorAll('[data-set-pal]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-set-pal]').forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
        const p = b.dataset.setPal;
        if (p === 'blush') document.documentElement.removeAttribute('data-rosee-palette');
        else document.documentElement.setAttribute('data-rosee-palette', p);
      });
    });

    document.getElementById('RFontPreset')?.addEventListener('change', (e) => {
      document.documentElement.style.setProperty('--r-display', e.target.value);
    });

    document.getElementById('RFontUpload')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      const status = document.getElementById('RFontStatus');
      if (!file) return;
      try {
        const buf = await file.arrayBuffer();
        const face = new FontFace('MerchantCustomDisplay', buf);
        await face.load();
        document.fonts.add(face);
        document.documentElement.style.setProperty('--r-display', "'MerchantCustomDisplay', Georgia, serif");
        if (status) status.textContent = `✓ Loaded "${file.name}" across all headings!`;
      } catch {
        if (status) status.textContent = 'Please upload a valid .woff2, .ttf, or .otf font file.';
      }
    });

    renderCart();
    syncWishlistUI();
  });
})();
