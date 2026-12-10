/* ==========================================================================
   MALLOW — Multi-Page Pastel Rainbow Shopify Storefront Engine
   Shared across Home, Shop All/Categories, Product Page & Bio Links
   ========================================================================== */

(function () {
  'use strict';

  const FREE_SHIP_GOAL = 50;

  const ANNOUNCEMENTS = [
    'SPRING CASUAL DROP: 25% OFF CLOTHING & ACCESSORIES · FREE SHIPPING OVER $50',
    'FREE PASTEL CLAW CLIP INCLUDED WITH EVERY ORDER OVER $50',
    'EASY 30-DAY SIZE EXCHANGES · TRACKED DELIVERY ON ALL ORDERS',
  ];

  const PRODUCTS = {
    'pink-crew': {
      id: 'pink-crew',
      name: 'Cotton Candy Everyday Crewneck',
      cat: 'clothing',
      catLabel: 'Casual Clothing',
      badge: 'Best Seller',
      vendor: 'MALLOW · CLOTHING',
      price: 34,
      compare: 44,
      rating: '4.9 ★ (142 reviews)',
      img: 'mallow-demo-images/pink-crewneck.jpg',
      gallery: [
        'mallow-demo-images/pink-crewneck.jpg',
        'mallow-demo-images/hero-cardigans.jpg',
        'mallow-demo-images/weekend-hoodie.jpg',
        'mallow-demo-images/pastel-crossbody.jpg',
      ],
      colors: [
        { name: 'Cotton Pink', hex: '#f6a8cf' },
        { name: 'Sky Mist', hex: '#b7e2f5' },
        { name: 'Butter Cream', hex: '#f8e69d' },
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      desc: 'Ultra-soft brushed fleece crewneck with a flattering relaxed drop-shoulder fit. Designed to pair effortlessly with light-wash denim, mini skirts, or matching joggers.',
      fabric: '80% Combed Ring-Spun Cotton, 20% Recycled Fleece. Pre-shrunk and machine washable.',
    },
    'pastel-bags': {
      id: 'pastel-bags',
      name: 'Pastel Mini Chain Crossbody',
      cat: 'accessories',
      catLabel: 'Cute Accessories',
      badge: '2 Colors',
      vendor: 'MALLOW · ACCESSORIES',
      price: 38,
      compare: 48,
      rating: '5.0 ★ (98 reviews)',
      img: 'mallow-demo-images/pastel-crossbody.jpg',
      gallery: [
        'mallow-demo-images/pastel-crossbody.jpg',
        'mallow-demo-images/blush-purse-charm.jpg',
        'mallow-demo-images/lilac-jewelry.jpg',
        'mallow-demo-images/hero-cardigans.jpg',
      ],
      colors: [
        { name: 'Mint Sorbet', hex: '#b8eedd' },
        { name: 'Blush Pink', hex: '#ffd4eb' },
        { name: 'Soft Lilac', hex: '#d9cff9' },
      ],
      sizes: ['One Size', 'Gift Wrapped (+$0)'],
      desc: 'Structured matte-finish mini crossbody with lightweight silver chain strap and magnetic flap clasp. Fits phone, lip gloss, keys, and card holder without bulk.',
      fabric: '100% Vegan Matte Leatherette with polished silver-tone hardware and lined interior.',
    },
    'butter-set': {
      id: 'butter-set',
      name: 'Buttercup Cropped Sweat Set',
      cat: 'clothing',
      catLabel: 'Casual Clothing',
      badge: 'Cozy Set',
      vendor: 'MALLOW · CLOTHING',
      price: 54,
      compare: 68,
      rating: '4.9 ★ (116 reviews)',
      img: 'mallow-demo-images/butter-sweatset.jpg',
      gallery: [
        'mallow-demo-images/butter-sweatset.jpg',
        'mallow-demo-images/pink-crewneck.jpg',
        'mallow-demo-images/weekend-hoodie.jpg',
        'mallow-demo-images/denim-jacket.jpg',
      ],
      colors: [
        { name: 'Buttercup', hex: '#f8df73' },
        { name: 'Cloud Pink', hex: '#ffd4eb' },
        { name: 'Lavender', hex: '#d9cff9' },
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      desc: 'Two-piece matching cropped pullover hoodie and high-rise cinched joggers in sunny buttercup fleece. Cozy enough for flights, cute enough for coffee runs.',
      fabric: 'Midweight 340 GSM Cotton-Blend French Terry with elastic drawcord waist.',
    },
    'lilac-jewels': {
      id: 'lilac-jewels',
      name: 'Gold Bead Necklace & Hoops Set',
      cat: 'accessories',
      catLabel: 'Cute Accessories',
      badge: 'Gift Pick',
      vendor: 'MALLOW · ACCESSORIES',
      price: 24,
      compare: 32,
      rating: '4.9 ★ (84 reviews)',
      img: 'mallow-demo-images/lilac-jewelry.jpg',
      gallery: [
        'mallow-demo-images/lilac-jewelry.jpg',
        'mallow-demo-images/blush-purse-charm.jpg',
        'mallow-demo-images/pastel-crossbody.jpg',
        'mallow-demo-images/rosy-sunglasses.jpg',
      ],
      colors: [
        { name: '18k Gold', hex: '#e7c675' },
        { name: 'Rose Gold', hex: '#ebb4a8' },
      ],
      sizes: ['16"–18" Adjustable'],
      desc: 'Dainty layered gold-beaded snake chain paired with matching huggie hoops. Tarnish-resistant and featherlight for everyday stacking.',
      fabric: '18k Gold-Plated Stainless Steel · Nickel-free, hypoallergenic & water-friendly.',
    },
    'denim-jacket': {
      id: 'denim-jacket',
      name: 'Cloud-Wash Oversized Denim Jacket',
      cat: 'clothing',
      catLabel: 'Casual Clothing',
      badge: 'New In',
      vendor: 'MALLOW · CLOTHING',
      price: 58,
      compare: 72,
      rating: '5.0 ★ (67 reviews)',
      img: 'mallow-demo-images/denim-jacket.jpg',
      gallery: [
        'mallow-demo-images/denim-jacket.jpg',
        'mallow-demo-images/rosy-sunglasses.jpg',
        'mallow-demo-images/hero-cardigans.jpg',
        'mallow-demo-images/pink-crewneck.jpg',
      ],
      colors: [
        { name: 'Cloud Blue', hex: '#a8cbe0' },
        { name: 'Soft Ivory', hex: '#f5f1e6' },
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      desc: 'Lived-in light cloud-wash denim jacket with relaxed boyfriend sleeves, deep front pockets, and soft broken-in cotton feel from day one.',
      fabric: '100% Soft-Wash Cotton Denim · Cold gentle wash, hang dry.',
    },
    'blush-purse': {
      id: 'blush-purse',
      name: 'Blush Purse + Daisy Keychain',
      cat: 'accessories',
      catLabel: 'Cute Accessories',
      badge: 'Everyday',
      vendor: 'MALLOW · ACCESSORIES',
      price: 32,
      compare: 40,
      rating: '4.8 ★ (73 reviews)',
      img: 'mallow-demo-images/blush-purse-charm.jpg',
      gallery: [
        'mallow-demo-images/blush-purse-charm.jpg',
        'mallow-demo-images/pastel-crossbody.jpg',
        'mallow-demo-images/lilac-jewelry.jpg',
        'mallow-demo-images/rosy-sunglasses.jpg',
      ],
      colors: [
        { name: 'Dusty Blush', hex: '#eab2b8' },
        { name: 'Butter Cream', hex: '#f7e499' },
      ],
      sizes: ['One Size + Daisy Charm'],
      desc: 'Roomy zip-top everyday shoulder bag bundled with our matching enamel daisy keychain charm and matching snap coin pouch.',
      fabric: 'Soft-touch pebbled vegan leather with smooth gold zip closure.',
    },
    'rosy-shades': {
      id: 'rosy-shades',
      name: 'Rosy Tint Retro Sunglasses',
      cat: 'accessories',
      catLabel: 'Cute Accessories',
      badge: 'Trending',
      vendor: 'MALLOW · ACCESSORIES',
      price: 19,
      compare: 26,
      rating: '4.9 ★ (112 reviews)',
      img: 'mallow-demo-images/rosy-sunglasses.jpg',
      gallery: [
        'mallow-demo-images/rosy-sunglasses.jpg',
        'mallow-demo-images/denim-jacket.jpg',
        'mallow-demo-images/blush-purse-charm.jpg',
        'mallow-demo-images/pastel-crossbody.jpg',
      ],
      colors: [
        { name: 'Rosy Pink', hex: '#f28ca8' },
        { name: 'Lilac Haze', hex: '#c7b8f5' },
        { name: 'Honey Amber', hex: '#f2c978' },
      ],
      sizes: ['One Size (UV400)'],
      desc: 'Slim 90s rectangular frames in translucent candy-rose acetate with full UV400 protection. Includes a soft pastel microfiber pouch.',
      fabric: 'Lightweight plant-based acetate with scratch-resistant UV400 lenses.',
    },
    'weekend-hoodie': {
      id: 'weekend-hoodie',
      name: 'Lilac-Trim Relaxed Hoodie',
      cat: 'sale',
      catLabel: 'Sweet Sale',
      badge: '30% Off',
      vendor: 'MALLOW · SALE',
      price: 36,
      compare: 52,
      rating: '4.9 ★ (91 reviews)',
      img: 'mallow-demo-images/weekend-hoodie.jpg',
      gallery: [
        'mallow-demo-images/weekend-hoodie.jpg',
        'mallow-demo-images/pink-crewneck.jpg',
        'mallow-demo-images/hero-cardigans.jpg',
        'mallow-demo-images/butter-sweatset.jpg',
      ],
      colors: [
        { name: 'Heather Lilac', hex: '#c8c3dc' },
        { name: 'Cotton Pink', hex: '#ffd4eb' },
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      desc: 'Super cozy pullover hoodie with contrast berry-lilac drawcords and roomy kangaroo pocket. Marked down 30% for our spring casual drop.',
      fabric: '85% Organic Cotton Fleece, 15% Poly · Relaxed true-to-size fit.',
    },
  };

  window.MALLOW_PRODUCTS = PRODUCTS;

  const CAT_META = {
    all: {
      kicker: 'All Collections · Women\'s Casual Boutique',
      title: 'Shop Everything',
      sub: 'Relaxed everyday tops, cozy sweat sets, light-wash denim, pastel mini bags, sunglasses & gold jewelry.',
    },
    clothing: {
      kicker: 'Everyday Fits · Tops, Sets & Denim',
      title: 'Casual Clothing',
      sub: 'Soft fleece crewnecks, matching cropped sweat sets, relaxed hoodies, and cloud-wash denim jackets.',
    },
    accessories: {
      kicker: 'Cute Finishing Touches',
      title: 'Cute Accessories',
      sub: 'Pastel mini chain bags, daisy purse charms, UV400 retro sunglasses, and tarnish-resistant gold jewelry.',
    },
    sale: {
      kicker: 'Limited Time · Up to 30% Off',
      title: 'Sweet Sale',
      sub: 'Pastel markdowns on fan-favorite casual clothing & accessories while sizes last.',
    },
  };

  // Persistent State
  function loadJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  let cart = loadJSON('mallow_bag', [
    { ...PRODUCTS['pink-crew'], variant: 'Cotton Pink · M', qty: 1 },
  ]);
  let wishlist = loadJSON('mallow_wish', ['pastel-bags']);
  let annIdx = 0;

  function saveState() {
    try {
      localStorage.setItem('mallow_bag', JSON.stringify(cart));
      localStorage.setItem('mallow_wish', JSON.stringify(wishlist));
    } catch (e) { /* ignore storage errors */ }
  }

  // Restore saved palette across pages
  try {
    const savedPal = localStorage.getItem('mallow_palette');
    if (savedPal && savedPal !== 'rainbow') {
      document.documentElement.setAttribute('data-palette', savedPal);
    }
  } catch (e) { /* ignore */ }

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const toastEl = $('#mwToast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  // 1. Scroll Reveal
  const revEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    revEls.forEach((el) => io.observe(el));
  } else {
    revEls.forEach((el) => el.classList.add('is-in'));
  }

  // 2. Announcement Bar Arrows
  const annText = $('#mwAnnText');
  function syncAnn() {
    if (annText) annText.textContent = ANNOUNCEMENTS[annIdx];
  }
  $('#mwAnnPrev')?.addEventListener('click', () => {
    annIdx = (annIdx - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length;
    syncAnn();
  });
  $('#mwAnnNext')?.addEventListener('click', () => {
    annIdx = (annIdx + 1) % ANNOUNCEMENTS.length;
    syncAnn();
  });

  // 3. Multi-Slide Hero Carousel (Home Page)
  const slides = $$('[data-hero-slide]');
  const dots = $$('[data-hero-dot]');
  let slideIdx = 0;
  let slideTimer = null;

  function goSlide(next) {
    if (!slides.length) return;
    slideIdx = (next + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === slideIdx));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === slideIdx));
  }

  function startAuto() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goSlide(slideIdx + 1), 6500);
  }

  $('#mwHeroPrev')?.addEventListener('click', () => { goSlide(slideIdx - 1); startAuto(); });
  $('#mwHeroNext')?.addEventListener('click', () => { goSlide(slideIdx + 1); startAuto(); });
  dots.forEach((d) => d.addEventListener('click', () => { goSlide(Number(d.dataset.heroDot)); startAuto(); }));
  $('#mwHero')?.addEventListener('mouseenter', () => clearInterval(slideTimer));
  $('#mwHero')?.addEventListener('mouseleave', startAuto);
  if (slides.length > 1) startAuto();

  // 4. Shared Product Card HTML Builder (used by Shop All & PDP Related)
  function buildProductCard(p) {
    const saved = wishlist.includes(p.id);
    const swatches = p.colors.map((c) => `<span class="mw-swatch-dot" style="background:${c.hex}" title="${c.name}"></span>`).join('');
    return `
      <article class="mw-prod" data-prod-cat="${p.cat}" data-prod-id="${p.id}">
        <div class="mw-prod-media">
          <a href="mallow-product.html?item=${p.id}" style="display:block;height:100%;">
            <img src="${p.img}" alt="${p.name}">
          </a>
          <span class="mw-prod-badge">${p.badge}</span>
          <button type="button" class="mw-wish-btn ${saved ? 'is-saved' : ''}" data-wish-id="${p.id}" aria-label="Save ${p.name}">${saved ? '♥' : '♡'}</button>
          <div class="mw-prod-quickbar">
            <button type="button" class="mw-qv-btn" data-qv-open="${p.id}">Select Options</button>
          </div>
        </div>
        <div class="mw-prod-body">
          <span class="mw-prod-vendor">${p.vendor}</span>
          <a href="mallow-product.html?item=${p.id}"><h3 class="mw-prod-name">${p.name}</h3></a>
          <div class="mw-prod-swatches">${swatches}</div>
          <div class="mw-prod-foot">
            <span class="mw-prod-price">$${p.price.toFixed(2)}<span class="mw-prod-compare">$${p.compare.toFixed(2)}</span></span>
            <button type="button" class="mw-quick-btn" data-qv-open="${p.id}">+ Select</button>
          </div>
        </div>
      </article>
    `;
  }

  // 5. Home Page Quick Filter Pills
  function applyHomeFilter(cat) {
    $$('[data-filter]').forEach((b) => b.classList.toggle('is-active', b.dataset.filter === cat));
    $$('[data-prod-cat]').forEach((card) => {
      const show = cat === 'all' || card.dataset.prodCat === cat || (cat === 'sale' && card.dataset.prodCat === 'sale');
      card.classList.toggle('is-hidden', !show);
    });
  }

  $$('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if ($('#mwShopGrid')) {
        activeShopCat = btn.dataset.filter;
        renderShopPage();
      } else {
        applyHomeFilter(btn.dataset.filter);
      }
    });
  });

  // 6. Shop All / Category Collections Page (mallow-shop.html)
  const shopGrid = $('#mwShopGrid');
  let activeShopCat = 'all';
  let activeShopQuery = '';
  let activeShopSort = 'featured';

  function renderShopPage() {
    if (!shopGrid) return;
    const meta = CAT_META[activeShopCat] || CAT_META.all;
    const hero = $('#mwCatHero');
    if (hero) hero.setAttribute('data-cat-theme', activeShopCat);
    if ($('#mwCatKicker')) $('#mwCatKicker').textContent = meta.kicker;
    if ($('#mwCatTitle')) $('#mwCatTitle').textContent = meta.title;
    if ($('#mwCatSub')) $('#mwCatSub').textContent = meta.sub;
    $$('[data-filter]').forEach((b) => b.classList.toggle('is-active', b.dataset.filter === activeShopCat));

    let list = Object.values(PRODUCTS).filter((p) => {
      const catOk = activeShopCat === 'all'
        || p.cat === activeShopCat
        || (activeShopCat === 'sale' && p.compare - p.price >= 10);
      const q = activeShopQuery.trim().toLowerCase();
      const qOk = !q || p.name.toLowerCase().includes(q) || p.catLabel.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (activeShopSort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (activeShopSort === 'price-desc') list.sort((a, b) => b.price - a.price);

    if ($('#mwShopCount')) $('#mwShopCount').textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;
    shopGrid.innerHTML = list.length
      ? list.map(buildProductCard).join('')
      : '<p style="grid-column:1/-1;text-align:center;padding:42px 0;color:var(--muted);">No pastel pieces matched your search. Try clearing the search filter.</p>';
  }

  if (shopGrid) {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get('cat');
    if (paramCat && CAT_META[paramCat]) activeShopCat = paramCat;

    $('#mwShopSearch')?.addEventListener('input', (e) => {
      activeShopQuery = e.target.value;
      renderShopPage();
    });
    $('#mwShopSort')?.addEventListener('change', (e) => {
      activeShopSort = e.target.value;
      renderShopPage();
    });
    renderShopPage();
  }

  // 7. Full Product Detail Page (mallow-product.html)
  const pdpRoot = $('#mwPdpRoot');
  if (pdpRoot) {
    const params = new URLSearchParams(window.location.search);
    const itemId = params.get('item');
    const prod = PRODUCTS[itemId] || PRODUCTS['pink-crew'];
    let pdpColor = prod.colors[0].name;
    let pdpSize = prod.sizes[Math.min(2, prod.sizes.length - 1)];
    let pdpQty = 1;

    document.title = `${prod.name} | Pastel Mallow`;
    if ($('#mwCrumbCat')) {
      $('#mwCrumbCat').textContent = prod.catLabel;
      $('#mwCrumbCat').setAttribute('href', `mallow-shop.html?cat=${prod.cat}`);
    }
    if ($('#mwCrumbName')) $('#mwCrumbName').textContent = prod.name;
    if ($('#mwPdpMainImg')) { $('#mwPdpMainImg').src = prod.img; $('#mwPdpMainImg').alt = prod.name; }
    if ($('#mwPdpBadge')) $('#mwPdpBadge').textContent = prod.badge;
    if ($('#mwPdpRating')) $('#mwPdpRating').textContent = prod.rating;
    if ($('#mwPdpTitle')) $('#mwPdpTitle').textContent = prod.name;
    if ($('#mwPdpPrice')) $('#mwPdpPrice').textContent = `$${prod.price.toFixed(2)}`;
    if ($('#mwPdpCompare')) $('#mwPdpCompare').textContent = `$${prod.compare.toFixed(2)}`;
    if ($('#mwPdpDesc')) $('#mwPdpDesc').textContent = prod.desc;
    if ($('#mwPdpFabric')) $('#mwPdpFabric').textContent = prod.fabric;
    if ($('#mwPdpColorVal')) $('#mwPdpColorVal').textContent = pdpColor;
    if ($('#mwPdpSizeVal')) $('#mwPdpSizeVal').textContent = pdpSize;

    const thumbsEl = $('#mwPdpThumbs');
    if (thumbsEl) {
      thumbsEl.innerHTML = prod.gallery.map((src, i) => `
        <button type="button" class="mw-pdp-thumb ${i === 0 ? 'is-active' : ''}" data-thumb-src="${src}" aria-label="View photo ${i + 1}">
          <img src="${src}" alt="${prod.name} view ${i + 1}">
        </button>
      `).join('');
      $$('[data-thumb-src]', thumbsEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          if ($('#mwPdpMainImg')) $('#mwPdpMainImg').src = btn.dataset.thumbSrc;
          $$('[data-thumb-src]', thumbsEl).forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });
    }

    const colWrap = $('#mwPdpColors');
    if (colWrap) {
      colWrap.innerHTML = prod.colors.map((c, i) => `
        <button type="button" class="mw-color-pill ${i === 0 ? 'is-active' : ''}" data-pdp-color="${c.name}">
          <span class="mw-swatch-dot" style="background:${c.hex}"></span>${c.name}
        </button>
      `).join('');
      $$('[data-pdp-color]', colWrap).forEach((btn) => {
        btn.addEventListener('click', () => {
          pdpColor = btn.dataset.pdpColor;
          if ($('#mwPdpColorVal')) $('#mwPdpColorVal').textContent = pdpColor;
          $$('[data-pdp-color]', colWrap).forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });
    }

    const sizeWrap = $('#mwPdpSizes');
    if (sizeWrap) {
      sizeWrap.innerHTML = prod.sizes.map((s) => `
        <button type="button" class="mw-size-pill ${s === pdpSize ? 'is-active' : ''}" data-pdp-size="${s}">${s}</button>
      `).join('');
      $$('[data-pdp-size]', sizeWrap).forEach((btn) => {
        btn.addEventListener('click', () => {
          pdpSize = btn.dataset.pdpSize;
          if ($('#mwPdpSizeVal')) $('#mwPdpSizeVal').textContent = pdpSize;
          $$('[data-pdp-size]', sizeWrap).forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });
    }

    const qtyNum = $('#mwPdpQty');
    $('#mwPdpDec')?.addEventListener('click', () => {
      pdpQty = Math.max(1, pdpQty - 1);
      if (qtyNum) qtyNum.textContent = String(pdpQty);
    });
    $('#mwPdpInc')?.addEventListener('click', () => {
      pdpQty += 1;
      if (qtyNum) qtyNum.textContent = String(pdpQty);
    });

    $('#mwPdpAddBtn')?.addEventListener('click', () => {
      addBag(prod.id, `${pdpColor} · ${pdpSize}`, pdpQty);
    });

    const relGrid = $('#mwRelatedGrid');
    if (relGrid) {
      const related = Object.values(PRODUCTS).filter((p) => p.id !== prod.id).slice(0, 4);
      relGrid.innerHTML = related.map(buildProductCard).join('');
    }
  }

  // 7.5 Blog Category Filter (mallow-blog.html) & Expanded Article Page (mallow-article.html)
  const BLOG_POSTS = {
    crewneck: {
      slug: 'crewneck',
      cat: 'outfits',
      tag: 'Outfit Ideas',
      date: 'May 14, 2026',
      read: '3 min read',
      author: 'Written by Chloe & Maya',
      title: '5 Effortless Ways to Style a Cotton-Candy Crewneck',
      lead: 'From high-waisted light denim and sneakers to layered collars with pastel mini bags, here are five casual outfits you can wear on repeat.',
      img: 'mallow-demo-images/pink-crewneck.jpg',
      prodId: 'pink-crew',
      quote: 'A great pastel sweatshirt should feel like a cozy Sunday morning while still looking put-together enough for iced coffee with friends.',
      sections: [
        {
          h: '1. Light-Wash Denim + Mini Crossbody',
          p: 'Tuck just the front hem of our Cotton Candy Everyday Crewneck into straight-leg cloud-wash jeans, slip on crisp white sneakers, and sling our Mint Sorbet Mini Crossbody across the front for an instant pop of pastel contrast.',
        },
        {
          h: '2. Layered Over a Crisp White Collar',
          p: 'Want a soft preppy twist? Layer a lightweight white collared shirt underneath so the collar and cuffs peek out cleanly. Pair with dainty gold huggie hoops to keep the neckline bright and polished.',
        },
      ],
      tips: [
        'Size up one size if you love wearing crewnecks with bike shorts and chunky socks.',
        'Wash inside-out in cold water to keep the brushed interior fleece cloud-soft.',
        'Pair cotton-candy pink with mint, sky blue, or buttercream accessories for effortless balance.',
      ],
    },
    minibag: {
      slug: 'minibag',
      cat: 'accessories',
      tag: 'Accessories',
      date: 'May 08, 2026',
      read: '2 min read',
      author: 'Written by Maya',
      title: 'What Actually Fits Inside Our Pastel Mini Chain Bag?',
      lead: 'Small on the outside, surprisingly smart on the inside. Here is our real everyday carry breakdown for coffee runs, concerts, and weekend errands.',
      img: 'mallow-demo-images/pastel-crossbody.jpg',
      prodId: 'pastel-bags',
      quote: 'Hands-free bags are the secret to actually enjoying your weekend—no heavy shoulder straps, just the essentials.',
      sections: [
        {
          h: 'Structured Space Without the Bulk',
          p: 'Because our Pastel Mini Chain Crossbody uses a softly structured gusseted base instead of floppy fabric, it comfortably holds a Pro Max phone, slim card holder, lip gloss, compact mirror, and car keys all at once.',
        },
        {
          h: 'Day-to-Night Chain Versatility',
          p: 'Wear the silver chain full-length as a casual crossbody over hoodies and denim jackets, or double-loop the strap inside the magnetic flap to turn it into a chic shoulder bag for dinner.',
        },
      ],
      tips: [
        'Use a slim snap cardholder to leave extra space for foldable sunglasses.',
        'Wipe the matte vegan finish gently with a damp microfiber cloth after rainy days.',
        'Clip a pastel daisy charm onto the side ring for extra personality.',
      ],
    },
    denim: {
      slug: 'denim',
      cat: 'fit',
      tag: 'Fit Guide',
      date: 'May 02, 2026',
      read: '4 min read',
      author: 'Written by Chloe',
      title: 'How to Nail the Perfect Oversized Cloud-Wash Denim Fit',
      lead: 'Wondering whether to take your true size or size up? Our quick fit breakdown shows how each size drapes over tees, dresses, and hoodies.',
      img: 'mallow-demo-images/denim-jacket.jpg',
      prodId: 'denim-jacket',
      quote: 'A broken-in light-wash denim jacket is the single hardest-working layer in a pastel closet.',
      sections: [
        {
          h: 'True to Size vs. Boyfriend Oversized',
          p: 'We cut the Cloud-Wash Oversized Denim Jacket with dropped shoulders and relaxed sleeves already built in. Order your normal size for a roomy everyday fit that layers smoothly over a midweight crewneck.',
        },
        {
          h: 'Cuffing the Sleeves for Proportion',
          p: 'Roll the cuffs up twice to show off stacked bracelets or let a contrasting pastel hoodie cuff peek out—it instantly adds shape and keeps oversized outerwear flattering on every height.',
        },
      ],
      tips: [
        'XS–S fits comfortably over fitted tops and light sweaters; size up only for super-slouchy streetwear drape.',
        'Pair cloud-blue denim with buttercup yellow or rosy tinted shades for sunny spring contrast.',
        'Air-dry flat after cold washing so the soft-wash finish stays buttery.',
      ],
    },
    jewelry: {
      slug: 'jewelry',
      cat: 'accessories',
      tag: 'Accessories',
      date: 'Apr 25, 2026',
      read: '3 min read',
      author: 'Written by Maya',
      title: 'The 2-Minute Trick to Tangle-Free Gold Necklace Layering',
      lead: 'Pair a 16-inch beaded snake chain with tiny gold huggie hoops to instantly polish any relaxed sweatshirt or cardigan.',
      img: 'mallow-demo-images/lilac-jewelry.jpg',
      prodId: 'lilac-jewels',
      quote: 'Even the coziest hoodie looks intentional the second you add dainty layered gold.',
      sections: [
        {
          h: 'Mix Two Different Chain Textures',
          p: 'The secret to necklaces that stay separate all day is mixing weights: a flat or beaded snake chain sits smoothly against your collarbone while a slightly longer pendant chain drops cleanly 2 inches below.',
        },
        {
          h: 'Water-Friendly Everyday Shine',
          p: 'Our 18k gold-plated stainless steel sets are nickel-free and tarnish-resistant, so you never have to worry about taking them off between busy days.',
        },
      ],
      tips: [
        'Keep at least 1.5 to 2 inches of length difference between layered chains.',
        'Store chains clasped flat in your travel pouch so they never knot.',
        'Match warm 18k gold with lilac, cream, and baby pink tops for a soft glow.',
      ],
    },
    capsule: {
      slug: 'capsule',
      cat: 'outfits',
      tag: 'Outfit Ideas',
      date: 'Apr 18, 2026',
      read: '3 min read',
      author: 'Written by Chloe & Maya',
      title: 'Our 4-Piece Pastel Weekend & Airport Capsule Checklist',
      lead: 'Pack light without sacrificing cute photos: one buttercup sweat set, one denim jacket, rosy UV400 shades, and a blush shoulder bag equal six outfits.',
      img: 'mallow-demo-images/butter-sweatset.jpg',
      prodId: 'butter-set',
      quote: 'When every piece shares the same dreamy pastel color story, packing takes five minutes flat.',
      sections: [
        {
          h: 'Travel Day Comfort First',
          p: 'Wear the Buttercup Cropped Sweat Set with your Cloud-Wash Denim Jacket over your shoulders on the plane—stay cozy through chilly terminals without stuffing bulky layers into your carry-on.',
        },
        {
          h: 'Swap Accessories to Refresh Every Day',
          p: 'Switch from sneakers and retro sunglasses at brunch to layered gold hoops and our Blush Purse for dinner without changing your base staples.',
        },
      ],
      tips: [
        'Wear your heaviest layer (denim jacket or hoodie) in transit to save suitcase room.',
        'Pack sunglasses inside a soft microfiber pouch inside your everyday shoulder bag.',
        'Stick to 2–3 pastel colors so every top pairs with every bottom.',
      ],
    },
    care: {
      slug: 'care',
      cat: 'fit',
      tag: 'Fit & Care',
      date: 'Apr 10, 2026',
      read: '2 min read',
      author: 'Written by Chloe',
      title: 'Keeping Pastel Sweaters & Bags Looking Brand New',
      lead: 'Simple cold-wash fleece habits and gentle vegan-leather care tips that keep soft pinks, lavenders, and creams bright season after season.',
      img: 'mallow-demo-images/blush-purse-charm.jpg',
      prodId: 'blush-purse',
      quote: 'Pastels stay bright and cloud-soft for years when you treat them gently on laundry day.',
      sections: [
        {
          h: 'Wash Pastels Together in Cold Water',
          p: 'Always separate pastel pinks, creams, and baby blues from dark denim or black tees. Cold water prevents dye transfer and preserves the brushed interior softness of fleece sets.',
        },
        {
          h: 'Spot-Clean Mini Bags in Seconds',
          p: 'For makeup smudges or coffee drips on vegan leather bags, dab gently with lukewarm water and a drop of mild soap on a soft cloth—never use harsh alcohol wipes.',
        },
      ],
      tips: [
        'Skip high-heat tumble drying; hang dry or tumble low for 10 minutes to prevent shrinking.',
        'Stuff structured mini bags with tissue paper when stored so they hold their crisp shape.',
        'Use a mesh laundry bag for knit cardigans and delicate ties.',
      ],
    },
  };

  // Blog Category Filter Pills (mallow-blog.html)
  $$('[data-blog-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.blogFilter;
      $$('[data-blog-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      $$('[data-post-cat]').forEach((card) => {
        const show = cat === 'all' || card.dataset.postCat === cat;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Expanded Single Article Renderer (mallow-article.html)
  const artRoot = $('#mwArticleRoot');
  if (artRoot) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('post');
    const postKeys = Object.keys(BLOG_POSTS);
    const post = BLOG_POSTS[slug] || BLOG_POSTS.crewneck;
    const postIdx = postKeys.indexOf(post.slug);
    const prevPost = BLOG_POSTS[postKeys[(postIdx - 1 + postKeys.length) % postKeys.length]];
    const nextPost = BLOG_POSTS[postKeys[(postIdx + 1) % postKeys.length]];
    const featProd = PRODUCTS[post.prodId] || PRODUCTS['pink-crew'];

    document.title = `${post.title} | Pastel Mallow Journal`;
    if ($('#mwArtCrumb')) $('#mwArtCrumb').textContent = post.tag;
    if ($('#mwArtTag')) $('#mwArtTag').textContent = post.tag;
    if ($('#mwArtDate')) $('#mwArtDate').textContent = `${post.date} · ${post.read}`;
    if ($('#mwArtAuthor')) $('#mwArtAuthor').textContent = post.author;
    if ($('#mwArtTitle')) $('#mwArtTitle').textContent = post.title;
    if ($('#mwArtLead')) $('#mwArtLead').textContent = post.lead;
    if ($('#mwArtCover')) { $('#mwArtCover').src = post.img; $('#mwArtCover').alt = post.title; }

    const bodyEl = $('#mwArtBody');
    if (bodyEl) {
      const secHtml = post.sections.map((s) => `<h2>${s.h}</h2><p>${s.p}</p>`).join('');
      const tipsHtml = post.tips.map((t) => `<li>${t}</li>`).join('');
      bodyEl.innerHTML = `
        <p>${post.lead}</p>
        <blockquote class="mw-art-quote">"${post.quote}"</blockquote>
        ${secHtml}
        <div class="mw-art-tip">
          <strong>✦ Pastel Studio Styling Notes</strong>
          <ul>${tipsHtml}</ul>
        </div>
      `;
    }

    if ($('#mwArtShopCard')) {
      $('#mwArtShopCard').innerHTML = buildProductCard(featProd);
    }

    if ($('#mwArtPrev')) {
      $('#mwArtPrev').setAttribute('href', `mallow-article.html?post=${prevPost.slug}`);
      $('#mwArtPrevTitle').textContent = prevPost.title;
    }
    if ($('#mwArtNext')) {
      $('#mwArtNext').setAttribute('href', `mallow-article.html?post=${nextPost.slug}`);
      $('#mwArtNextTitle').textContent = nextPost.title;
    }

    const moreEl = $('#mwMorePosts');
    if (moreEl) {
      const others = postKeys.filter((k) => k !== post.slug).slice(0, 3).map((k) => BLOG_POSTS[k]);
      moreEl.innerHTML = others.map((p) => `
        <article class="mw-post-card">
          <a href="mallow-article.html?post=${p.slug}" class="mw-post-media"><img src="${p.img}" alt="${p.title}"></a>
          <div class="mw-post-body">
            <span class="mw-post-tag">${p.tag}</span>
            <a href="mallow-article.html?post=${p.slug}"><h3 class="mw-post-title">${p.title}</h3></a>
            <p class="mw-post-excerpt">${p.lead}</p>
            <div class="mw-post-meta"><span>${p.read}</span><a href="mallow-article.html?post=${p.slug}" style="color:var(--pink-deep);">Read Article &rarr;</a></div>
          </div>
        </article>
      `).join('');
    }

    $('#mwCopyLink')?.addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
      showToast('Article link copied!');
    });

    const progBar = $('#mwReadProg');
    if (progBar) {
      window.addEventListener('scroll', () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      }, { passive: true });
    }
  }

  // 8. Quick-Select Product Card Modal (#mwQuickModal)
  const qvModal = $('#mwQuickModal');
  let qvProd = null;
  let qvColor = '';
  let qvSize = '';
  let qvQty = 1;

  function openQuickView(id) {
    const p = PRODUCTS[id];
    if (!p || !qvModal) return;
    qvProd = p;
    qvColor = p.colors[0].name;
    qvSize = p.sizes[Math.min(2, p.sizes.length - 1)];
    qvQty = 1;

    if ($('#mwQvImg')) { $('#mwQvImg').src = p.img; $('#mwQvImg').alt = p.name; }
    if ($('#mwQvVendor')) $('#mwQvVendor').textContent = `${p.vendor} · ${p.rating}`;
    if ($('#mwQvTitle')) $('#mwQvTitle').textContent = p.name;
    if ($('#mwQvPrice')) $('#mwQvPrice').textContent = `$${p.price.toFixed(2)}`;
    if ($('#mwQvCompare')) $('#mwQvCompare').textContent = `$${p.compare.toFixed(2)}`;
    if ($('#mwQvBadge')) $('#mwQvBadge').textContent = p.badge;
    if ($('#mwQvDesc')) $('#mwQvDesc').textContent = p.desc;
    if ($('#mwQvColorLbl')) $('#mwQvColorLbl').textContent = qvColor;
    if ($('#mwQvSizeLbl')) $('#mwQvSizeLbl').textContent = qvSize;
    if ($('#mwQvQty')) $('#mwQvQty').textContent = '1';
    if ($('#mwQvFullLink')) $('#mwQvFullLink').setAttribute('href', `mallow-product.html?item=${p.id}`);

    const cWrap = $('#mwQvColors');
    if (cWrap) {
      cWrap.innerHTML = p.colors.map((c, i) => `
        <button type="button" class="mw-color-pill ${i === 0 ? 'is-active' : ''}" data-qv-color="${c.name}">
          <span class="mw-swatch-dot" style="background:${c.hex}"></span>${c.name}
        </button>
      `).join('');
      $$('[data-qv-color]', cWrap).forEach((b) => b.addEventListener('click', () => {
        qvColor = b.dataset.qvColor;
        if ($('#mwQvColorLbl')) $('#mwQvColorLbl').textContent = qvColor;
        $$('[data-qv-color]', cWrap).forEach((x) => x.classList.toggle('is-active', x === b));
      }));
    }

    const sWrap = $('#mwQvSizes');
    if (sWrap) {
      sWrap.innerHTML = p.sizes.map((s) => `
        <button type="button" class="mw-size-pill ${s === qvSize ? 'is-active' : ''}" data-qv-size="${s}">${s}</button>
      `).join('');
      $$('[data-qv-size]', sWrap).forEach((b) => b.addEventListener('click', () => {
        qvSize = b.dataset.qvSize;
        if ($('#mwQvSizeLbl')) $('#mwQvSizeLbl').textContent = qvSize;
        $$('[data-qv-size]', sWrap).forEach((x) => x.classList.toggle('is-active', x === b));
      }));
    }

    openEl(qvModal);
  }

  $('#mwQvDec')?.addEventListener('click', () => {
    qvQty = Math.max(1, qvQty - 1);
    if ($('#mwQvQty')) $('#mwQvQty').textContent = String(qvQty);
  });
  $('#mwQvInc')?.addEventListener('click', () => {
    qvQty += 1;
    if ($('#mwQvQty')) $('#mwQvQty').textContent = String(qvQty);
  });
  $('#mwQvAddBtn')?.addEventListener('click', () => {
    if (!qvProd) return;
    closeEl(qvModal);
    addBag(qvProd.id, `${qvColor} · ${qvSize}`, qvQty);
  });

  // 9. Drawers (Cart, Wishlist, Mobile Menu) & Size Modal
  const bagDrawer = $('#mwBagDrawer');
  const wishDrawer = $('#mwWishDrawer');
  const mobDrawer = $('#mwMobDrawer');
  const sizeModal = $('#mwSizeModal');

  const openEl = (el) => { if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); } };
  const closeEl = (el) => { if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); } };

  function renderBag() {
    const qty = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    $$('[data-mw-count]').forEach((e) => (e.textContent = String(qty)));
    const subEl = $('#mwBagSub');
    if (subEl) subEl.textContent = `$${total.toFixed(2)}`;

    const pct = Math.min(1, total / FREE_SHIP_GOAL);
    const fill = $('#mwShipFill');
    const txt = $('#mwShipTxt');
    if (fill) fill.style.setProperty('--p', String(pct));
    if (txt) {
      txt.innerHTML = total >= FREE_SHIP_GOAL
        ? 'Unlocked: <strong>Free Tracked Shipping + Free Pastel Claw Clip!</strong>'
        : `Add <strong>$${(FREE_SHIP_GOAL - total).toFixed(2)}</strong> more for Free Shipping + Free Claw Clip`;
    }

    const list = $('#mwBagItems');
    if (!list) return;
    if (!cart.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:32px 0;">Your cloud bag is empty.</p>';
      return;
    }

    list.innerHTML = cart.map((it, idx) => `
      <div class="mw-bag-row">
        <img src="${it.img}" alt="${it.name}">
        <div>
          <strong style="display:block;font-size:14px;">${it.name}</strong>
          <span style="font-size:11.5px;color:var(--muted);">${it.variant || it.vendor}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
            <div class="mw-qty">
              <button type="button" data-dec="${idx}" aria-label="Decrease">-</button>
              <span>${it.qty}</span>
              <button type="button" data-inc="${idx}" aria-label="Increase">+</button>
            </div>
            <strong>$${(it.price * it.qty).toFixed(2)}</strong>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderWish() {
    $$('[data-mw-wish-count]').forEach((e) => (e.textContent = String(wishlist.length)));
    $$('[data-wish-id]').forEach((btn) => {
      const saved = wishlist.includes(btn.dataset.wishId);
      btn.classList.toggle('is-saved', saved);
      btn.textContent = saved ? '♥' : '♡';
    });
    const list = $('#mwWishItems');
    if (!list) return;
    if (!wishlist.length) {
      list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:32px 0;">No saved favorites yet.</p>';
      return;
    }
    list.innerHTML = wishlist.map((id) => {
      const p = PRODUCTS[id];
      if (!p) return '';
      return `
        <div class="mw-bag-row">
          <img src="${p.img}" alt="${p.name}">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <a href="mallow-product.html?item=${p.id}" style="font-size:14px;font-weight:700;">${p.name}</a>
            <span style="font-size:13px;font-weight:700;">$${p.price.toFixed(2)}</span>
            <button type="button" class="mw-quick-btn" data-add-id="${p.id}">+ Add to Bag</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function addBag(id, variant, qty = 1) {
    const p = PRODUCTS[id];
    if (!p) return;
    const vLabel = variant || `${p.colors[0].name} · ${p.sizes[0]}`;
    const found = cart.find((i) => i.id === id && i.variant === vLabel);
    if (found) found.qty += qty;
    else cart.push({ ...p, variant: vLabel, qty });
    saveState();
    renderBag();
    closeEl(wishDrawer);
    openEl(bagDrawer);
    showToast(`Added ${p.name} (${vLabel})`);
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-bag-open]')) openEl(bagDrawer);
    if (e.target.closest('[data-bag-close]')) closeEl(bagDrawer);
    if (e.target.closest('[data-wish-open]')) openEl(wishDrawer);
    if (e.target.closest('[data-wish-close]')) closeEl(wishDrawer);
    if (e.target.closest('[data-mob-open]')) openEl(mobDrawer);
    if (e.target.closest('[data-mob-close]')) closeEl(mobDrawer);
    if (e.target.closest('[data-qv-close]')) closeEl(qvModal);
    if (e.target.closest('[data-size-open]')) openEl(sizeModal);
    if (e.target.closest('[data-size-close]')) closeEl(sizeModal);

    const qvBtn = e.target.closest('[data-qv-open]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.qvOpen);
      return;
    }

    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) addBag(addBtn.dataset.addId);

    const wishBtn = e.target.closest('[data-wish-id]');
    if (wishBtn) {
      const id = wishBtn.dataset.wishId;
      if (wishlist.includes(id)) wishlist = wishlist.filter((x) => x !== id);
      else wishlist.push(id);
      saveState();
      renderWish();
      showToast(wishlist.includes(id) ? 'Saved to favorites' : 'Removed from favorites');
    }

    const decBtn = e.target.closest('[data-dec]');
    if (decBtn) {
      const idx = Number(decBtn.dataset.dec);
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      saveState();
      renderBag();
    }

    const incBtn = e.target.closest('[data-inc]');
    if (incBtn) {
      cart[Number(incBtn.dataset.inc)].qty += 1;
      saveState();
      renderBag();
    }
  });

  // 10. Newsletter Forms (Home, Blog Hero, Expanded Article & Shared Footer)
  ['#mwNewsForm', '#mwFootNewsForm', '#mwBlogNewsForm', '#mwArtNewsForm'].forEach((sel) => {
    $(sel)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = $('input[type="email"]', e.target);
      if (!inp || !inp.value.trim()) return;
      inp.value = '';
      showToast('You are on the weekly blog list! Check your inbox for 15% off special offers.');
    });
  });

  // 11. Live Pastel Studio (Palettes + Frame Shape + Banner Text + Font Upload)
  const studioFab = $('#mwStudioFab');
  const studioPanel = $('#mwStudioPanel');
  studioFab?.addEventListener('click', () => {
    const open = studioPanel?.classList.toggle('is-open');
    studioFab.setAttribute('aria-expanded', String(open));
  });

  $$('[data-set-pal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pal = btn.dataset.setPal;
      if (pal === 'rainbow') document.documentElement.removeAttribute('data-palette');
      else document.documentElement.setAttribute('data-palette', pal);
      try { localStorage.setItem('mallow_palette', pal); } catch (e) { /* ignore */ }
      $$('[data-set-pal]').forEach((b) => b.classList.toggle('is-active', b === btn));
      showToast(`Palette: ${btn.textContent.trim()}`);
    });
  });

  $$('[data-set-frame]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fr = btn.dataset.setFrame;
      if (fr === 'scallop') document.documentElement.removeAttribute('data-frame');
      else document.documentElement.setAttribute('data-frame', fr);
      $$('[data-set-frame]').forEach((b) => b.classList.toggle('is-active', b === btn));
      goSlide(0);
      showToast(`Hero frame: ${btn.textContent.trim()}`);
    });
  });

  $('#mwEditHero')?.addEventListener('input', (e) => {
    const el = $('#mwHeroTitle');
    if (el) el.textContent = e.target.value.trim() || 'best picks';
  });

  $('#mwEditAnn')?.addEventListener('input', (e) => {
    if (annText) annText.textContent = e.target.value.trim() || ANNOUNCEMENTS[0];
  });

  $('#mwFontUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const face = new FontFace('MallowCustomScript', buf);
      await face.load();
      document.fonts.add(face);
      document.documentElement.style.setProperty('--font-script', "'MallowCustomScript', cursive");
      showToast(`Applied custom font: ${file.name}`);
    } catch (err) {
      showToast('Upload a valid .woff2, .woff, or .ttf font');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeEl(bagDrawer);
      closeEl(wishDrawer);
      closeEl(mobDrawer);
      closeEl(qvModal);
      closeEl(sizeModal);
      studioPanel?.classList.remove('is-open');
    }
  });

  // 12. Scroll-Linked Pastel Background Elements (Scattered Across Every Page)
  const DOODLE_SVGS = [
    // 0: Pastel Rainbow Cloud
    '<svg width="64" height="44" viewBox="0 0 64 46" fill="none"><path d="M10 35a22 22 0 0 1 44 0" stroke="#f49ac8" stroke-width="4" stroke-linecap="round"/><path d="M16 35a16 16 0 0 1 32 0" stroke="#b9a7f7" stroke-width="4" stroke-linecap="round"/><path d="M22 35a10 10 0 0 1 20 0" stroke="#f5d96e" stroke-width="4" stroke-linecap="round"/><path d="M27 35a5 5 0 0 1 10 0" stroke="#8ad3ee" stroke-width="3.5" stroke-linecap="round"/></svg>',
    // 1: Coquette Pastel Bow
    '<svg width="56" height="40" viewBox="0 0 58 42" fill="none"><path d="M29 21C22 10 8 9 7 19c-1 9 12 12 22 2z" fill="#ffd4eb" stroke="#e87fb6" stroke-width="1.8"/><path d="M29 21c7-11 21-12 22-2 1 9-12 12-22 2z" fill="#ffd4eb" stroke="#e87fb6" stroke-width="1.8"/><path d="M25 23l-6 13M33 23l6 13" stroke="#e87fb6" stroke-width="2.4" stroke-linecap="round"/><circle cx="29" cy="21" r="4.2" fill="#f7e499" stroke="#e87fb6" stroke-width="1.6"/></svg>',
    // 2: Buttercup Daisy
    '<svg width="46" height="46" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="9" r="5.4" fill="#d9cff9"/><circle cx="20" cy="31" r="5.4" fill="#d9cff9"/><circle cx="9" cy="20" r="5.4" fill="#d9cff9"/><circle cx="31" cy="20" r="5.4" fill="#d9cff9"/><circle cx="12.2" cy="12.2" r="4.8" fill="#ffd4eb"/><circle cx="27.8" cy="27.8" r="4.8" fill="#ffd4eb"/><circle cx="27.8" cy="12.2" r="4.8" fill="#ffd4eb"/><circle cx="12.2" cy="27.8" r="4.8" fill="#ffd4eb"/><circle cx="20" cy="20" r="5.5" fill="#f7e499"/></svg>',
    // 3: Mini Chain Purse
    '<svg width="48" height="48" viewBox="0 0 46 46" fill="none"><path d="M17 19v-3a6 6 0 0 1 12 0v3" stroke="#8b76d6" stroke-width="2.2" stroke-linecap="round"/><rect x="11" y="19" width="24" height="16" rx="5" fill="#ccebf7" stroke="#5caad1" stroke-width="1.8"/><circle cx="23" cy="26" r="2.3" fill="#f7e499"/></svg>',
    // 4: Retro Rosy Sunglasses
    '<svg width="64" height="34" viewBox="0 0 68 36" fill="none"><rect x="8" y="10" width="22" height="15" rx="7" fill="#ffd4eb" stroke="#e87fb6" stroke-width="2"/><rect x="38" y="10" width="22" height="15" rx="7" fill="#ffd4eb" stroke="#e87fb6" stroke-width="2"/><path d="M30 16h8" stroke="#e87fb6" stroke-width="2" stroke-linecap="round"/></svg>',
    // 5: Sparkling Stars Trio
    '<svg width="46" height="46" viewBox="0 0 46 46" fill="none"><path d="M20 4l2.8 10.2L33 17l-10.2 2.8L20 30l-2.8-10.2L7 17l10.2-2.8L20 4z" fill="#f7e499"/><path d="M36 24l1.6 5.4L43 31l-5.4 1.6L36 38l-1.6-5.4L29 31l5.4-1.6L36 24z" fill="#b9a7f7"/></svg>',
    // 6: Sweet Pastel Hearts
    '<svg width="46" height="42" viewBox="0 0 46 42" fill="none"><path d="M18 30s-9-5.4-9-11.6A5 5 0 0 1 18 15a5 5 0 0 1 9 3.4C27 24.6 18 30 18 30z" fill="#ffd4eb"/><path d="M34 22s-5.5-3.4-5.5-7.2A3.2 3.2 0 0 1 34 12.6a3.2 3.2 0 0 1 5.5 2.2C39.5 18.6 34 22 34 22z" fill="#ccebf7"/></svg>',
    // 7: Wavy Ribbon Squiggle
    '<svg width="64" height="28" viewBox="0 0 68 30" fill="none"><path d="M4 11c7-8 14 8 21 0s14 8 21 0 14 8 18 0" stroke="#ccebf7" stroke-width="4" stroke-linecap="round"/><path d="M4 21c7-8 14 8 21 0s14 8 21 0 14 8 18 0" stroke="#ffd4eb" stroke-width="3.5" stroke-linecap="round"/></svg>',
  ];

  const mainEl = document.querySelector('main');
  if (mainEl && !document.querySelector('.mw-bio-wrap')) {
    const layer = document.createElement('div');
    layer.className = 'mw-ambient-layer';
    layer.setAttribute('aria-hidden', 'true');

    // Keep all Hero sections completely untouched by starting the ambient layer below the hero
    const heroEl = mainEl.querySelector('.mw-hero, .mw-cat-hero, .mw-about-hero, .mw-blog-hero, .mw-art-hero');
    function syncLayerTop() {
      const heroBottom = heroEl ? heroEl.offsetTop + heroEl.offsetHeight + 16 : 24;
      layer.style.top = `${heroBottom}px`;
    }

    // Page-seeded pseudo-random scatter spread evenly across the full width (not just edges)
    const seedStr = window.location.pathname + window.location.search;
    let seed = 42;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const isHome = !!$('#mwHero');
    const count = isHome ? 14 : 10;
    const xLanes = [6, 26, 48, 70, 88, 16, 60, 80, 36, 10, 52, 76, 22, 90];
    const doodles = [];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'mw-bg-doodle';
      const svgIdx = (i + Math.floor(rand() * DOODLE_SVGS.length)) % DOODLE_SVGS.length;
      el.innerHTML = DOODLE_SVGS[svgIdx];

      const baseX = xLanes[i % xLanes.length];
      const leftPct = Math.max(3, Math.min(91, baseX + (rand() * 10 - 5))).toFixed(2);
      const topPct = (4 + (i / count) * 90 + (rand() * 4 - 2)).toFixed(2);
      el.style.top = `${topPct}%`;
      el.style.left = `${leftPct}%`;

      const dir = i % 2 === 0 ? -1 : 1;
      const speedY = dir * (0.05 + rand() * 0.11);
      const speedX = (rand() > 0.5 ? 1 : -1) * (8 + rand() * 12);
      const baseRot = Math.round(rand() * 28 - 14);
      const rotSpeed = -dir * (0.025 + rand() * 0.045);
      const phase = rand() * Math.PI * 2;

      layer.appendChild(el);
      doodles.push({ el, speedY, speedX, baseRot, rotSpeed, phase });
    }

    mainEl.appendChild(layer);
    syncLayerTop();
    window.addEventListener('resize', syncLayerTop, { passive: true });

    let ticking = false;
    function updateDoodles() {
      ticking = false;
      const y = window.scrollY || 0;
      for (let i = 0; i < doodles.length; i++) {
        const d = doodles[i];
        const dy = Math.max(-130, Math.min(130, y * d.speedY));
        const dx = Math.sin(y * 0.0038 + d.phase) * d.speedX;
        const rot = d.baseRot + y * d.rotSpeed;
        d.el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      }
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateDoodles);
      }
    }, { passive: true });
    updateDoodles();
  }

  renderBag();
  renderWish();
})();
