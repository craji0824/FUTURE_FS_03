/**
 * Smoothly scrolls to a target section ID using an editorial ease-in-out curve,
 * accounting for sticky header height and respecting prefers-reduced-motion.
 */
export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const header = document.querySelector('.site-header');
  const headerOffset = header ? header.getBoundingClientRect().height : 0;
  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset + 1
  );

  if (reducedMotion) {
    window.scrollTo(0, targetY);
    return;
  }

  animateWindowScroll(targetY, () => {
    target.classList.remove('section--arriving');
    // Force reflow so rapid repeated clicks replay the subtle arrival transition
    void target.offsetWidth;
    target.classList.add('section--arriving');
    window.setTimeout(() => {
      target.classList.remove('section--arriving');
    }, 700);
  });
}

export function scrollToTopSmooth() {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reducedMotion) {
    window.scrollTo(0, 0);
    return;
  }

  animateWindowScroll(0);
}

function animateWindowScroll(destinationY, onComplete) {
  const startY = window.scrollY;
  const distance = destinationY - startY;
  if (Math.abs(distance) < 4) {
    onComplete?.();
    return;
  }

  const duration = Math.min(820, Math.max(460, Math.abs(distance) * 0.38));
  const startTime = performance.now();

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      onComplete?.();
    }
  };

  window.requestAnimationFrame(step);
}
