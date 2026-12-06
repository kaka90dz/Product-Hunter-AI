/**
 * Carnestly e-mail pop-up.
 *
 * - The edge tab opens the dialog at any time (click-triggered, never annoying).
 * - It opens by itself once: after `data-auto-delay` ms or half-way down the page,
 *   never on cart, checkout or account pages, not again for 14 days after a
 *   dismissal, nor ever once the code was shown (remembered in localStorage).
 * - The code is shown without signing up. Only when the (unchecked) consent box is
 *   ticked does the form post to Shopify to subscribe the address; otherwise nothing
 *   is sent. After Shopify's post-back it opens on the code (or the error).
 * - `?popup=1` opens the form and `?popup=merci` the code, for previews.
 */
const STORE_KEY = 'carnestly-popup';
const DAY = 86_400_000;

const readState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
  } catch {
    return {};
  }
};

/** @param {Record<string, number>} patch */
const writeState = (patch) => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ ...readState(), ...patch }));
  } catch {
    // Private mode or blocked storage: the pop-up simply may show again.
  }
};

class CarnestlyPopup extends HTMLElement {
  /** @type {AbortController | undefined} */
  #abort;
  #timer = 0;

  connectedCallback() {
    this.#abort = new AbortController();
    const { signal } = this.#abort;
    const dialog = this.querySelector('dialog');
    if (!(dialog instanceof HTMLDialogElement)) return;

    const state = this.querySelector('[data-popup-state]')?.getAttribute('data-popup-state') || 'idle';
    const preview = new URLSearchParams(window.location.search).get('popup');
    if (state === 'success') writeState({ subscribed: Date.now() });
    if (state === 'success' || preview === 'merci') this.#showSuccess(dialog);

    dialog.addEventListener('close', () => {
      if (state === 'idle' && !preview) writeState({ dismissed: Date.now() });
    }, { signal });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    }, { signal });
    this.querySelector('[data-popup-shop]')?.addEventListener('click', () => dialog.close(), { signal });
    this.querySelector('[data-popup-copy]')?.addEventListener('click', (event) => this.#copy(event.currentTarget), { signal });

    const email = this.querySelector('[data-popup-email]');
    const consent = this.querySelector('[data-popup-consent]');
    consent?.addEventListener('change', () => {
      if (email instanceof HTMLInputElement && consent instanceof HTMLInputElement) email.required = consent.checked;
    }, { signal });
    this.querySelector('form')?.addEventListener('submit', (event) => {
      // Ticked box: let Shopify record the subscription. Otherwise show the code and send nothing.
      if (consent instanceof HTMLInputElement && consent.checked) return;
      event.preventDefault();
      writeState({ revealed: Date.now() });
      this.#showSuccess(dialog);
      const copy = this.querySelector('[data-popup-copy]');
      if (copy instanceof HTMLElement) copy.focus();
    }, { signal });

    if (state !== 'idle' || preview) {
      this.#open(dialog);
      return;
    }
    this.#arm(dialog, signal);
  }

  disconnectedCallback() {
    this.#abort?.abort();
    window.clearTimeout(this.#timer);
  }

  /** @param {HTMLDialogElement} dialog */
  #showSuccess(dialog) {
    dialog.setAttribute('aria-labelledby', 'carnestly-popup-title');
    this.querySelector('[data-popup-success]')?.removeAttribute('hidden');
    this.querySelector('[data-popup-form]')?.setAttribute('hidden', '');
  }

  /** @param {HTMLDialogElement} dialog */
  #open(dialog) {
    if (dialog.open || document.querySelector('dialog[open]')) return;
    dialog.showModal();
  }

  /**
   * @param {HTMLDialogElement} dialog
   * @param {AbortSignal} signal
   */
  #arm(dialog, signal) {
    const saved = readState();
    if (saved.subscribed || saved.revealed) return;
    if (saved.dismissed && Date.now() - saved.dismissed < 14 * DAY) return;
    if (/^\/(cart|checkout|account|checkouts)/.test(window.location.pathname)) return;

    const auto = new AbortController();
    signal.addEventListener('abort', () => auto.abort());
    const fire = () => {
      auto.abort();
      window.clearTimeout(this.#timer);
      this.#open(dialog);
    };
    this.#timer = window.setTimeout(fire, Number(this.dataset.autoDelay) || 30_000);
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.5) fire();
    }, { passive: true, signal: auto.signal });
  }

  /** @param {EventTarget | null} button */
  async #copy(button) {
    const code = this.querySelector('[data-popup-code]')?.textContent?.trim();
    if (!code || !(button instanceof HTMLButtonElement)) return;
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = button.dataset.copied || button.textContent;
    } catch {
      const target = this.querySelector('[data-popup-code]');
      if (!target) return;
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }
}

if (!customElements.get('carnestly-popup')) customElements.define('carnestly-popup', CarnestlyPopup);
