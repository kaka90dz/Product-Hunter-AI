/**
 * Counts a number up from zero the first time it scrolls into view, keeping any
 * text after the number (for example "40 cm"). Pair it with a visually hidden copy
 * of the final value and aria-hidden="true" on the element, so assistive tech reads
 * the real value once. Visitors who prefer reduced motion see the final value only.
 */
class CarnestlyCount extends HTMLElement {
  /** @type {IntersectionObserver | undefined} */
  #observer;
  #frame = 0;

  connectedCallback() {
    const match = this.textContent?.trim().match(/^(\d+)(.*)$/s);
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const finalText = this.textContent ?? '';
    const target = Number(match[1]);
    const suffix = match[2];
    let first = true;

    this.#observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (!visible) {
          if (first) this.textContent = `0${suffix}`;
          first = false;
          return;
        }
        this.#observer?.disconnect();
        const start = performance.now();
        const duration = 900;
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - progress) ** 3;
          this.textContent = progress < 1 ? `${Math.round(target * eased)}${suffix}` : finalText;
          if (progress < 1) this.#frame = requestAnimationFrame(step);
        };
        this.#frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    this.#observer.observe(this);
  }

  disconnectedCallback() {
    this.#observer?.disconnect();
    cancelAnimationFrame(this.#frame);
  }
}

if (!customElements.get('carnestly-count')) customElements.define('carnestly-count', CarnestlyCount);
