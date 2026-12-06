import type Isotope from 'isotope-layout';

const isSpan = (target: EventTarget | null): target is HTMLElement =>
  target instanceof HTMLElement && target.matches('span');

// isotope-layout touches `window` when it's imported, so load it lazily
// on the client instead of at the top of the module.
const initIsotope = async () => {
  const { default: Isotope } = await import('isotope-layout');

  let iso: Isotope | undefined;
  const grid = document.querySelectorAll<HTMLElement>('.gallery');
  const filtersElem = document.querySelector<HTMLElement>('.filtering');
  const buttonGroups = document.querySelectorAll<HTMLElement>('.filtering');

  grid.forEach((item) => {
    iso = new Isotope(item, {
      itemSelector: '.items',
    });
  });

  if (filtersElem) {
    filtersElem.addEventListener('click', (event) => {
      if (!isSpan(event.target)) return;
      const filterValue = event.target.getAttribute('data-filter') ?? '*';
      iso?.arrange({ filter: filterValue });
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

export default initIsotope;
