export default function loadBackgroudImages() {
  const backgroudImages =
    document.querySelectorAll<HTMLElement>('[data-background]');

  backgroudImages.forEach((element) => {
    const image = element.dataset.background;
    element.style.backgroundImage = `url('${image}')`;
  });
}
