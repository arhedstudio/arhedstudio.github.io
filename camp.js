// The three pairs of eyes share a single, irregular blink timer.
const eyes = document.querySelectorAll('.blink');
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
let timer;

function waitForBlink() {
  clearTimeout(timer);
  if (still.matches || document.hidden) return;
  timer = setTimeout(() => {
    const pair = eyes[Math.floor(Math.random() * eyes.length)];
    pair.animate([
      { opacity: 0 },
      { opacity: 1, offset: 0.22 },
      { opacity: 1, offset: 0.78 },
      { opacity: 0 }
    ], 180);
    waitForBlink();
  }, 1500 + Math.random() * 2500);
}

still.addEventListener('change', waitForBlink);
document.addEventListener('visibilitychange', waitForBlink);
waitForBlink();
