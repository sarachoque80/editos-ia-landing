// Video strip: arrows move it by one screen of videos.
const strip = document.querySelector('.tape .reels');
const arrows = [...document.querySelectorAll('.tape__go')];
const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateArrows() {
  arrows[0].disabled = strip.scrollLeft < 8;
  arrows[1].disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8;
}
arrows.forEach((arrow) => arrow.addEventListener('click', () => {
  strip.scrollBy({ left: arrow.dataset.go * strip.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' });
}));
strip.addEventListener('scroll', updateArrows, { passive: true });
addEventListener('resize', updateArrows);
updateArrows();
