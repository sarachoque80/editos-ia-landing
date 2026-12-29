// Moving bars: repeats the cards so the loop has no seam and keeps a constant
// speed in pixels per second (data-speed), whatever the screen size.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('.bar').forEach((bar) => {
  const track = bar.querySelector('.bar__track');
  const originals = [...track.children];
  const speed = Number(bar.dataset.speed) || 48;

  function update() {
    track.querySelectorAll('[data-copy]').forEach((copy) => copy.remove());
    bar.classList.remove('is-moving');
    if (reducedMotion.matches) return;
    const distance = track.getBoundingClientRect().width;
    if (!distance) return;
    for (let i = 0; i < Math.ceil(bar.clientWidth / distance); i += 1) {
      originals.forEach((card) => {
        const copy = card.cloneNode(true);
        copy.dataset.copy = '';
        copy.setAttribute('aria-hidden', 'true');
        track.append(copy);
      });
    }
    bar.style.setProperty('--bar-distance', `${distance}px`);
    bar.style.setProperty('--bar-duration', `${distance / speed}s`);
    bar.classList.add('is-moving');
  }

  update();
  document.fonts.ready.then(update); // Text cards change width once the font loads.
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return; // Mobile address bar changes height only.
    lastWidth = window.innerWidth;
    update();
  });
  reducedMotion.addEventListener('change', update);
});

// Sample videos: one plays at a time, with sound and native controls.
const reels = [...document.querySelectorAll('.reel__v')];
reels.forEach((box) => {
  const video = box.querySelector('video');
  box.querySelector('button').addEventListener('click', () => {
    video.controls = true;
    video.play();
    video.focus();
  });
  video.addEventListener('play', () => {
    reels.forEach((other) => { if (other !== box) other.querySelector('video').pause(); });
    box.classList.add('is-playing');
  });
  video.addEventListener('ended', () => {
    video.controls = false;
    box.classList.remove('is-playing');
    video.load(); // Shows the cover again.
  });
});

// Mobile buy bar: visible after the hero, hidden while the offer is on screen.
const sticky = document.querySelector('.sticky');
const covered = new Set();
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? covered.add(e.target) : covered.delete(e.target)));
  const on = covered.size === 0;
  sticky.classList.toggle('is-on', on);
  sticky.setAttribute('aria-hidden', String(!on));
  sticky.querySelector('a').tabIndex = on ? 0 : -1;
});
document.querySelectorAll('.hero, .offer, .close').forEach((el) => watcher.observe(el));
