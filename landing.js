// Video strip. CSS moves it; this adds arrows, dragging and a hold while a video plays.
const tape = document.querySelector('.tape');
const view = tape.querySelector('.tape__view');
const track = tape.querySelector('.tape__track');
const drift = track.getAnimations()[0]; // Missing when the visitor asks for reduced motion.
let dragging = false;
let resting;

function hold() {
  const playing = [...track.querySelectorAll('video')].some((v) => !v.paused && !v.ended);
  tape.classList.toggle('is-held', playing || dragging || Boolean(resting));
}

// Holds the strip for a moment after the visitor moves it.
function rest(ms) {
  clearTimeout(resting);
  resting = setTimeout(() => { resting = 0; hold(); }, ms);
  hold();
}

// Positive px moves the videos to the right. The two identical sets make it endless.
function shift(px) {
  const { duration } = drift.effect.getTiming();
  const time = Number(drift.currentTime) + (px / (track.scrollWidth / 2)) * duration;
  drift.currentTime = ((time % duration) + duration) % duration;
}

function glide(px) {
  const start = performance.now();
  let done = 0;
  requestAnimationFrame(function step(now) {
    const t = Math.min(1, Math.max(0, (now - start) / 450));
    const next = px * (1 - (1 - t) ** 3);
    shift(next - done);
    done = next;
    if (t < 1) requestAnimationFrame(step);
  });
}

tape.querySelectorAll('.tape__go').forEach((arrow) => arrow.addEventListener('click', () => {
  const card = 268;
  const px = arrow.dataset.go * card * Math.max(1, Math.floor(view.clientWidth / card) - 1);
  if (!drift) { view.scrollBy({ left: -px }); return; }
  glide(px);
  rest(2500);
}));

if (drift) {
  track.querySelectorAll('video').forEach((video) => {
    video.addEventListener('play', () => {
      // Brings the whole video on screen.
      const box = video.getBoundingClientRect();
      const off = Math.max(0, 40 - box.left) - Math.max(0, box.right - innerWidth + 40);
      if (off) glide(off);
      hold();
    });
    ['pause', 'ended', 'emptied'].forEach((name) => video.addEventListener(name, hold));
  });

  let startX = 0;
  let lastX = null;
  view.addEventListener('pointerdown', (e) => {
    if (e.target.tagName !== 'VIDEO') startX = lastX = e.clientX;
  });
  view.addEventListener('pointermove', (e) => {
    if (lastX === null) return;
    if (!dragging && Math.abs(e.clientX - startX) > 8) {
      dragging = true;
      view.setPointerCapture(e.pointerId); // Also keeps the drag from counting as a tap on play.
      hold();
    }
    if (dragging) { shift(e.clientX - lastX); lastX = e.clientX; }
  });
  ['pointerup', 'pointercancel'].forEach((name) => addEventListener(name, () => {
    lastX = null;
    if (dragging) { dragging = false; rest(1500); }
  }));
}
