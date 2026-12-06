const scrollToTop = () => {
  const offset = 150;
  const progressWrap = document.querySelector<HTMLElement>('.progress-wrap');
  const progressPath = document.querySelector<SVGPathElement>(
    '.progress-wrap path'
  );
  if (!progressWrap || !progressPath) return;

  const pathLength = progressPath.getTotalLength();

  const updateProgress = () => {
    const scroll = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pathLength - (scroll * pathLength) / height;
    progressPath.style.strokeDashoffset = String(progress);
  };

  progressPath.style.transition = 'none';
  progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
  progressPath.style.strokeDashoffset = String(pathLength);
  progressPath.getBoundingClientRect();
  progressPath.style.transition = 'stroke-dashoffset 10ms linear';

  updateProgress();
  window.addEventListener('scroll', updateProgress);
  window.addEventListener('scroll', () => {
    progressWrap.classList.toggle('active-progress', window.scrollY > offset);
  });
  progressWrap.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

export default scrollToTop;
