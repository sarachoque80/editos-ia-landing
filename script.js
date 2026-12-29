// Countdown to a fixed date, in the visitor's own time. It never restarts: the bar goes away when it ends.
const topBar = document.querySelector('.top');
const until = new Date(topBar.dataset.until).getTime();
const units = [['d', 86400, 1000], ['h', 3600, 24], ['m', 60, 60], ['s', 1, 60]]
  .map(([name, seconds, wrap]) => [topBar.querySelector(`[data-u="${name}"]`), seconds, wrap]);

function tick() {
  const left = Math.floor((until - Date.now()) / 1000);
  if (left <= 0) {
    topBar.remove();
    return;
  }
  units.forEach(([el, seconds, wrap]) => {
    el.textContent = String(Math.floor(left / seconds) % wrap).padStart(2, '0');
  });
  setTimeout(tick, 1000 - (Date.now() % 1000));
}
tick();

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
