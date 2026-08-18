/**
 * Scroll the window, honouring reduced motion.
 *
 * Some embedded webviews ignore `behavior: "smooth"` entirely and simply
 * do nothing. If the page hasn't moved shortly after the request, fall
 * back to an instant jump so a nav link never appears broken.
 */
export function scrollToY(top: number) {
  if (typeof window === "undefined") return;

  const target = Math.max(0, top);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: target, behavior: "auto" });
    return;
  }

  const start = window.scrollY;
  window.scrollTo({ top: target, behavior: "smooth" });

  window.setTimeout(() => {
    const moved = Math.abs(window.scrollY - start) > 2;
    const needed = Math.abs(target - start) > 2;
    if (!moved && needed) window.scrollTo({ top: target, behavior: "auto" });
  }, 350);
}

/** Scroll an element to the top of the viewport, clearing the sticky nav. */
export function scrollToEl(el: Element, offset = 72) {
  scrollToY(el.getBoundingClientRect().top + window.scrollY - offset);
}
