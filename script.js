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

// Header button appears after the hero. Mobile buy bar also hides while the offer is on screen.
const sticky = document.querySelector('.sticky');
const covered = new Set();
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? covered.add(e.target) : covered.delete(e.target)));
  document.body.classList.toggle('is-past-hero', !covered.has(document.querySelector('.hero')));
  const on = covered.size === 0;
  sticky.classList.toggle('is-on', on);
  sticky.setAttribute('aria-hidden', String(!on));
  sticky.querySelector('a').tabIndex = on ? 0 : -1;
});
document.querySelectorAll('.hero, .offer, .close').forEach((el) => watcher.observe(el));
