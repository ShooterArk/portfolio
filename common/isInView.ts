interface IsInViewOptions {
  selector: string;
  callback: (target: Element) => void;
  whenOutOfView?: (target: Element) => void;
  /** Observe every element matching `selector` instead of just the first. */
  isElements?: boolean;
}

export default function isInView(options: IsInViewOptions) {
  if (!options.selector || !options.callback) return;

  const observe = (element: Element) => {
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) options.callback(entries[0].target);
      else options.whenOutOfView?.(entries[0].target);
    }).observe(element);
  };

  if (options.isElements) {
    document.querySelectorAll(options.selector).forEach(observe);
  } else {
    const element = document.querySelector(options.selector);
    if (element) observe(element);
  }
}
