/**
 * Carnestly home-page buy box.
 *
 * - Keeps the hidden variant `id` in step with the colour and offer radios
 *   (named `carnestly-option-<position>`), using the variant map in `script[data-variants]`.
 * - Disables the add buttons, hides the express checkout buttons and says so in
 *   `[data-stock-note]` when the chosen colour and offer are not available.
 * - Drives the photo gallery (`[data-gallery]`) and its counter and thumbnails.
 * - Shows the sticky add-to-cart bar (`[data-sticky]`) once the main button
 *   (`[data-sticky-anchor]`) has scrolled away, and hides it at the final band.
 * - Sends a small copy of the photo to the cart icon when the buyer adds to cart.
 *
 * Commands, sent with commandfor="carnestly-buy":
 *   --prev / --next          previous or next photo
 *   --go     value="<n>"     photo n (0-based)
 *   --color  value="<name>"  choose that colour and bring the buy box into view
 */
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

class CarnestlyBuy extends HTMLElement {
  /** @type {AbortController | undefined} */
  #abort;
  /** @type {Array<{id: number, options: string[], price: string, available?: boolean, media: number | null}>} */
  #variants = [];
  #index = 0;
  #frame = 0;

  connectedCallback() {
    this.#abort = new AbortController();
    const { signal } = this.#abort;

    try {
      this.#variants = JSON.parse(this.querySelector('script[data-variants]')?.textContent || '[]');
    } catch {
      this.#variants = [];
    }

    this.addEventListener(
      'change',
      (event) => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement) || !input.name.startsWith('carnestly-option-')) return;
        this.#update(Boolean(input.closest('[data-color-option]')), false);
      },
      { signal },
    );
    this.addEventListener('command', (event) => this.#onCommand(event), { signal });
    this.addEventListener('submit', (event) => this.#flyToCart(event.submitter), { capture: true, signal });
    this.#gallery?.addEventListener('scroll', () => this.#schedule(), { passive: true, signal });
    window.addEventListener('scroll', () => this.#schedule(), { passive: true, signal });
    window.addEventListener('resize', () => this.#schedule(), { passive: true, signal });

    this.#update(false, false);
    this.#syncSticky();
  }

  disconnectedCallback() {
    this.#abort?.abort();
    cancelAnimationFrame(this.#frame);
    this.#frame = 0;
  }

  get #gallery() {
    return this.querySelector('[data-gallery]');
  }

  get #slides() {
    return [...this.querySelectorAll('[data-gallery-slide]')];
  }

  #selectedOptions() {
    const count = this.#variants[0]?.options.length ?? 0;
    const selected = [];
    for (let position = 1; position <= count; position += 1) {
      const input = this.querySelector(`input[name="carnestly-option-${position}"]:checked`);
      selected.push(input instanceof HTMLInputElement ? input.value : null);
    }
    return selected;
  }

  /**
   * @param {boolean} showColor - Scroll the gallery to the chosen colour's photo.
   * @param {boolean} instant - Jump instead of scrolling smoothly.
   */
  #update(showColor, instant) {
    const selected = this.#selectedOptions();
    const variant = this.#variants.find((candidate) =>
      candidate.options.every((value, index) => selected[index] === null || selected[index] === value),
    );
    this.#setAvailable(Boolean(variant) && variant?.available !== false);
    if (!variant) return;

    const idInput = this.querySelector('form input[name="id"]');
    if (idInput instanceof HTMLInputElement) idInput.value = String(variant.id);

    for (const label of this.querySelectorAll('[data-price-label]')) label.textContent = variant.price;

    const offer = this.querySelector('[data-offer-option] input:checked');
    const perSeat = offer instanceof HTMLInputElement ? offer.dataset.perSeat : '';
    if (perSeat) {
      for (const label of this.querySelectorAll('[data-per-seat-label]')) label.textContent = perSeat;
    }

    const color = this.querySelector('[data-color-option] input:checked');
    if (color instanceof HTMLInputElement) {
      for (const label of this.querySelectorAll('[data-color-name]')) label.textContent = color.value;
    }

    if (variant.media === null) return;
    const slideImage = this.#slides[variant.media]?.querySelector('img');
    const thumb = this.querySelector('[data-sticky-image] img');
    if (slideImage instanceof HTMLImageElement && thumb instanceof HTMLImageElement) {
      thumb.removeAttribute('srcset');
      thumb.src = slideImage.currentSrc || slideImage.src;
    }
    if (showColor) this.#goTo(variant.media, instant);
  }

  /**
   * Turns the add buttons, their labels, the stock note and the express checkout buttons on or off.
   * @param {boolean} available
   */
  #setAvailable(available) {
    for (const button of this.querySelectorAll('button[name="add"]')) {
      if (button instanceof HTMLButtonElement) button.disabled = !available;
    }
    for (const label of this.querySelectorAll('[data-add-text]')) {
      if (!(label instanceof HTMLElement)) continue;
      const text = available ? label.dataset.availableText : label.dataset.unavailableText;
      if (text) label.textContent = text;
    }
    const note = this.querySelector('[data-stock-note]');
    if (note instanceof HTMLElement) note.textContent = available ? '' : note.dataset.message || '';
    const payment = this.querySelector('[data-payment-buttons]');
    if (payment instanceof HTMLElement) payment.hidden = !available;
  }

  /**
   * @param {number} index
   * @param {boolean} [instant]
   */
  #goTo(index, instant = false) {
    const gallery = this.#gallery;
    const total = this.#slides.length;
    if (!(gallery instanceof HTMLElement) || total === 0) return;
    const target = (index + total) % total;
    gallery.scrollTo({ left: target * gallery.clientWidth, behavior: instant || prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  /** @param {Event} event */
  #onCommand(event) {
    const command = /** @type {{ command?: string, source?: Element | null }} */ (event).command;
    const source = /** @type {{ source?: Element | null }} */ (event).source;
    const value = source instanceof HTMLButtonElement ? source.value : '';
    if (command === '--prev') this.#goTo(this.#index - 1);
    else if (command === '--next') this.#goTo(this.#index + 1);
    else if (command === '--go') this.#goTo(Number.parseInt(value, 10) || 0);
    else if (command === '--color') this.#pickColor(value);
  }

  /** @param {string} name */
  #pickColor(name) {
    const input = [...this.querySelectorAll('[data-color-option] input')].find(
      (candidate) => candidate instanceof HTMLInputElement && candidate.value === name,
    );
    if (!(input instanceof HTMLInputElement)) return;
    input.checked = true;
    this.#update(true, true);
    const region = this.closest('[id]') ?? this;
    region.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    input.focus({ preventScroll: true });
  }

  #schedule() {
    if (this.#frame) return;
    this.#frame = requestAnimationFrame(() => {
      this.#frame = 0;
      this.#syncGallery();
      this.#syncSticky();
    });
  }

  #syncGallery() {
    const gallery = this.#gallery;
    if (!(gallery instanceof HTMLElement)) return;
    const index = Math.round(Math.abs(gallery.scrollLeft) / Math.max(1, gallery.clientWidth));
    if (index === this.#index) return;
    this.#index = index;
    for (const counter of this.querySelectorAll('[data-gallery-index]')) counter.textContent = String(index + 1);
    this.querySelectorAll('[data-gallery-thumb]').forEach((thumb, position) => {
      thumb.setAttribute('aria-current', String(position === index));
    });
  }

  #syncSticky() {
    const sticky = this.querySelector('[data-sticky]');
    const anchor = this.querySelector('[data-sticky-anchor]');
    if (!(sticky instanceof HTMLElement) || !anchor) return;
    const finalBand = document.getElementById('carnestly-final');
    const rect = anchor.getBoundingClientRect();
    const passed = rect.bottom < 0;
    const ahead = rect.top > window.innerHeight && window.scrollY > window.innerHeight * 0.6;
    const reachedEnd = finalBand ? finalBand.getBoundingClientRect().top < window.innerHeight : false;
    const show = (passed || ahead) && !reachedEnd;
    if (show === sticky.hasAttribute('data-shown')) return;
    sticky.toggleAttribute('data-shown', show);
    sticky.inert = !show;
  }

  /** @param {HTMLElement | null} submitter */
  #flyToCart(submitter) {
    if (prefersReducedMotion() || !(submitter instanceof HTMLElement) || !submitter.matches('button[name="add"]')) return;
    const target = document.getElementById('header-cart-trigger');
    const source = submitter.closest('[data-sticky]')
      ? this.querySelector('[data-sticky-image] img')
      : this.#slides[this.#index]?.querySelector('img');
    if (!target || !(source instanceof HTMLImageElement)) return;
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (from.width === 0 || to.width === 0 || to.bottom < 0) return;

    const ghost = document.createElement('img');
    ghost.src = source.currentSrc || source.src;
    ghost.alt = '';
    ghost.className = 'pointer-events-none fixed z-50 size-16 rounded-xl object-cover shadow-xl';
    ghost.style.left = `${from.left + from.width / 2 - 32}px`;
    ghost.style.top = `${from.top + from.height / 2 - 32}px`;
    document.body.append(ghost);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    ghost
      .animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.3)`, opacity: 0.4 },
        ],
        { duration: 600, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
      )
      .finished.catch(() => {})
      .finally(() => {
        ghost.remove();
        target.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }],
          { duration: 380, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
        );
      });
  }
}

if (!customElements.get('carnestly-buy')) customElements.define('carnestly-buy', CarnestlyBuy);
