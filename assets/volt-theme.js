/* ==========================================================================
   VOLT — Original Vanilla JS for Shopify OS 2.0 Theme
   Handles: AJAX Cart Drawer, Free Shipping Bar, Swatches, 2-Pack Bundles
   ========================================================================== */
(function () {
  const cfg = window.VOLT || {
    cartDrawerEnabled: true,
    freeShippingThreshold: 5000,
    routes: { root: '/', cart: '/cart', cartAdd: '/cart/add', cartChange: '/cart/change' },
  };

  function formatMoney(cents) {
    return '$' + (Number(cents || 0) / 100).toFixed(2);
  }

  /* ---------------- Slide-Out Cart Drawer ---------------- */
  const drawer = document.getElementById('VoltCartDrawer');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-volt-cart-open]')) {
      e.preventDefault();
      openDrawer();
    }
    if (e.target.closest('[data-volt-cart-close]')) {
      e.preventDefault();
      closeDrawer();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  function updateShippingBar(totalCents) {
    const textEl = document.querySelector('[data-volt-shipping-text]');
    const fillEl = document.querySelector('[data-volt-shipping-fill]');
    const threshold = Number(cfg.freeShippingThreshold || 0);
    if (!textEl || !fillEl) return;

    if (threshold <= 0 || totalCents >= threshold) {
      textEl.innerHTML = '✓ FREE Tracked Shipping Unlocked!';
      fillEl.style.width = '100%';
    } else {
      const pct = Math.max(5, Math.min(100, Math.round((totalCents / threshold) * 100)));
      textEl.innerHTML = 'Add <strong>' + formatMoney(threshold - totalCents) + '</strong> more for FREE Tracked Shipping';
      fillEl.style.width = pct + '%';
    }
  }

  function renderCart(cart) {
    document.querySelectorAll('[data-volt-cart-count], [data-volt-drawer-count]').forEach((el) => {
      el.textContent = String(cart.item_count || 0);
    });
    const subtotalEl = document.querySelector('[data-volt-drawer-subtotal]');
    if (subtotalEl) subtotalEl.textContent = formatMoney(cart.total_price);
    updateShippingBar(cart.total_price || 0);

    const listEl = document.querySelector('[data-volt-drawer-items]');
    if (!listEl) return;

    if (!cart.items || cart.items.length === 0) {
      listEl.innerHTML =
        '<div class="v-drawer__empty"><p>Your cart is currently empty.</p><button type="button" class="v-btn v-btn--secondary" data-volt-cart-close>Continue Shopping</button></div>';
      return;
    }

    listEl.innerHTML = cart.items
      .map(
        (item, idx) => `
      <div class="v-cart-item" data-line="${idx + 1}">
        ${item.image ? `<img class="v-cart-item__img" src="${item.image}" alt="${item.product_title}" width="72" height="72">` : ''}
        <div class="v-cart-item__info">
          <a class="v-cart-item__title" href="${item.url}">${item.product_title}</a>
          ${item.variant_title ? `<span class="v-cart-item__variant">${item.variant_title}</span>` : ''}
          <div class="v-cart-item__row">
            <div class="v-qty">
              <button type="button" data-volt-qty-change="-1" data-line="${idx + 1}" data-qty="${item.quantity}">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-volt-qty-change="1" data-line="${idx + 1}" data-qty="${item.quantity}">+</button>
            </div>
            <strong class="v-cart-item__price">${formatMoney(item.final_line_price)}</strong>
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  async function refreshCart() {
    const res = await fetch(cfg.routes.root + 'cart.js');
    if (!res.ok) return;
    const cart = await res.json();
    renderCart(cart);
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-volt-qty-change]');
    if (!btn) return;
    const line = Number(btn.dataset.line);
    const delta = Number(btn.dataset.voltQtyChange);
    const current = Number(btn.dataset.qty || 1);
    const nextQty = Math.max(0, current + delta);
    try {
      const res = await fetch(cfg.routes.root + 'cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ line, quantity: nextQty }),
      });
      if (res.ok) {
        const cart = await res.json();
        renderCart(cart);
      }
    } catch (_) {}
  });

  /* ---------------- Product Buy Box (Swatches + Bundles + AJAX Add) ---------------- */
  document.querySelectorAll('[data-volt-buy-box]').forEach((box) => {
    const mainImg = box.querySelector('[data-volt-main-img]');
    const thumbs = box.querySelectorAll('[data-volt-thumb]');
    const swatches = box.querySelectorAll('[data-volt-swatch]');
    const bundles = box.querySelectorAll('[data-volt-bundle]');
    const secondWrap = box.querySelector('[data-volt-second-wrap]');
    const secondSelect = box.querySelector('[data-volt-second-select]');
    const hiddenId = box.querySelector('[data-volt-variant-id]');
    const variantLabel = box.querySelector('[data-volt-selected-label]');
    const priceEl = box.querySelector('[data-volt-price]');
    const submitBtn = box.querySelector('[data-volt-add-btn]');
    const form = box.querySelector('form[data-volt-ajax-form]');

    let bundleQty = 1;
    let singlePrice = priceEl ? priceEl.textContent.trim() : '';

    function setMainImg(src) {
      if (mainImg && src) {
        mainImg.src = src;
        mainImg.removeAttribute('srcset');
      }
    }

    thumbs.forEach((t) => {
      t.addEventListener('click', () => {
        thumbs.forEach((x) => x.classList.remove('is-active'));
        t.classList.add('is-active');
        setMainImg(t.dataset.voltThumb);
      });
    });

    swatches.forEach((s) => {
      s.addEventListener('click', () => {
        swatches.forEach((x) => x.classList.remove('is-active'));
        s.classList.add('is-active');
        if (hiddenId && s.dataset.variantId) hiddenId.value = s.dataset.variantId;
        if (variantLabel && s.dataset.variantTitle) variantLabel.textContent = s.dataset.variantTitle;
        if (priceEl && s.dataset.variantPrice) {
          priceEl.textContent = s.dataset.variantPrice;
          singlePrice = s.dataset.variantPrice;
        }
        if (s.dataset.variantImage) setMainImg(s.dataset.variantImage);
      });
    });

    bundles.forEach((b) => {
      b.addEventListener('click', () => {
        bundleQty = Number(b.dataset.voltBundle || 1);
        bundles.forEach((x) => x.classList.toggle('is-active', x === b));
        if (secondWrap) secondWrap.hidden = bundleQty !== 2;
        if (submitBtn) {
          const base = submitBtn.dataset.baseLabel || 'Add to Cart';
          submitBtn.textContent = bundleQty === 2 ? 'Add 2-Pack Bundle to Cart' : base + (singlePrice ? ' — ' + singlePrice : '');
        }
      });
    });

    if (form && cfg.cartDrawerEnabled) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const vid = Number(hiddenId ? hiddenId.value : 0);
        if (!vid) return form.submit();

        const orig = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Adding...';
        }

        let items = [{ id: vid, quantity: 1 }];
        if (bundleQty === 2) {
          const v2 = secondSelect ? Number(secondSelect.value || vid) : vid;
          items = v2 === vid ? [{ id: vid, quantity: 2 }] : [{ id: vid, quantity: 1 }, { id: v2, quantity: 1 }];
        }

        try {
          const res = await fetch(cfg.routes.root + 'cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ items }),
          });
          if (res.ok) {
            await refreshCart();
            openDrawer();
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = orig;
          }
        }
      });
    }
  });

  /* ---------------- 90s CRT TV Static Tune-In Controller ---------------- */
  class VoltCrtStage extends HTMLElement {
    connectedCallback() {
      this.canvas = this.querySelector('[data-crt-canvas]');
      this.statusEl = this.querySelector('[data-crt-status]');
      this.retuneBtn = this.querySelector('[data-crt-retune]');
      this.durationMs = Number(this.dataset.staticDuration || 2100);
      this.rafId = null;
      this.hasPlayed = false;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (this.retuneBtn) {
        this.retuneBtn.addEventListener('click', () => this.playBurst(true));
      }
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d', { alpha: true });
      this.canvas.width = 240;
      this.canvas.height = 135;

      if (this.reducedMotion) {
        this.finishLock();
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !this.hasPlayed) {
              this.hasPlayed = true;
              this.playBurst(false);
              this.observer.disconnect();
            }
          }
        },
        { threshold: 0.2 }
      );
      this.observer.observe(this);
    }

    disconnectedCallback() {
      this.stopAnimation();
      if (this.observer) this.observer.disconnect();
    }

    stopAnimation() {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    finishLock() {
      this.stopAnimation();
      this.dataset.crtState = 'locked';
      if (this.canvas) this.canvas.style.opacity = '0';
      if (this.statusEl) this.statusEl.textContent = 'CH 03 · SIGNAL LOCKED';
    }

    playBurst(isReplay) {
      if (!this.ctx || !this.canvas) return;
      this.stopAnimation();

      const w = this.canvas.width;
      const h = this.canvas.height;
      const imageData = this.ctx.createImageData(w, h);
      const buffer32 = new Uint32Array(imageData.data.buffer);
      const totalDuration = isReplay ? Math.min(this.durationMs, 1800) : this.durationMs;
      const startTime = performance.now();
      let lastDraw = 0;

      this.dataset.crtState = 'tuning';
      if (this.statusEl) this.statusEl.textContent = 'CH 03 · TUNING AV IN...';

      const renderFrame = (now) => {
        const progress = Math.min((now - startTime) / totalDuration, 1);
        if (progress >= 1) {
          this.finishLock();
          return;
        }
        if (now - lastDraw >= 34) {
          lastDraw = now;
          const intensity = progress > 0.45 ? Math.pow(1 - (progress - 0.45) / 0.55, 1.85) : 1;
          if (progress > 0.28 && this.dataset.crtState !== 'revealing') {
            this.dataset.crtState = 'revealing';
            if (this.statusEl) this.statusEl.textContent = 'CH 03 · VIDEO LOCKING';
          }
          const tearY = Math.floor((now * 0.09) % h);
          for (let y = 0; y < h; y++) {
            const isTear = y >= tearY && y < tearY + 6;
            const off = y * w;
            for (let x = 0; x < w; x++) {
              const rnd = (Math.random() * 255) | 0;
              const r = isTear ? Math.min(255, rnd + 50) : (rnd * 0.88) | 0;
              const g = isTear ? Math.min(255, rnd + 70) : (rnd * 0.96) | 0;
              const b = isTear ? 255 : Math.min(255, (rnd * 1.08) | 0);
              const a = (intensity * (isTear ? 185 : 135)) | 0;
              buffer32[off + x] = (a << 24) | (b << 16) | (g << 8) | r;
            }
          }
          this.ctx.putImageData(imageData, 0, 0);
          this.canvas.style.opacity = String((intensity * 0.72).toFixed(3));
        }
        this.rafId = requestAnimationFrame(renderFrame);
      };
      this.rafId = requestAnimationFrame(renderFrame);
    }
  }

  if (!customElements.get('volt-crt-stage')) {
    customElements.define('volt-crt-stage', VoltCrtStage);
  }
})();
