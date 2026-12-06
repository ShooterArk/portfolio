import type Isotope from 'isotope-layout';

const isSpan = (target: EventTarget | null): target is HTMLElement =>
  target instanceof HTMLElement && target.matches('span');

// isotope-layout touches `window` when it's imported, so load it lazily
// on the client instead of at the top of the module.
const initIsotope2 = async () => {
  const { default: Isotope } = await import('isotope-layout');

  const grid = document.querySelectorAll<HTMLElement>('.gallery2');
  const filtersElem = document.querySelector<HTMLElement>('.filtering');
  const buttonGroups = document.querySelectorAll<HTMLElement>('.filtering');

  const options: Isotope.IsotopeOptions = {
    itemSelector: '.items',
    masonry: {
      columnWidth: '.width2',
    },
  };

  let gallery2Iso: Isotope | undefined;
  grid.forEach((item) => {
    gallery2Iso = new Isotope(item, options);
  });

  if (filtersElem) {
    filtersElem.addEventListener('click', (event) => {
      if (!isSpan(event.target)) return;
      const filterValue = event.target.getAttribute('data-filter') ?? '*';
      gallery2Iso?.arrange({ filter: filterValue });
    });

    buttonGroups.forEach((buttonGroup) => {
      buttonGroup.addEventListener('click', (event) => {
        if (!isSpan(event.target)) return;
        buttonGroup.querySelector('.active')?.classList.remove('active');
        event.target.classList.add('active');
      });
    });
  }
};

export default initIsotope2;
