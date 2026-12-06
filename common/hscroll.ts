import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initHScroll() {
  if (window.innerWidth <= 991) return;

  /* ===============================  scroll  =============================== */

  gsap.registerPlugin(ScrollTrigger);

  const sections = gsap.utils.toArray<HTMLElement>('.panel');
  const container = document.querySelector<HTMLElement>('.thecontainer');
  if (!container) return;

  gsap.to(sections, {
    xPercent: -100 * (sections.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      // snap: 1 / (sections.length - 1),
      end: () => '+=' + container.offsetWidth,
    },
  });
}
