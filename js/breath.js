// Breathing pacer. pattern: list of [label, seconds, scale]
function makePacer({ orb, label, button, pattern, total = 120, onDone }) {
  let timer = null, endAt = 0;
  const stop = (msg) => {
    clearTimeout(timer); timer = null;
    orb.style.transitionDuration = '1s'; orb.style.transform = 'scale(.4)';
    label.textContent = msg || 'Ready'; button.textContent = button.dataset.idle || button.textContent;
    if (msg && onDone) onDone();
  };
  const step = (i) => {
    if (Date.now() >= endAt) return stop('Well done');
    const [name, secs, scale] = pattern()[i % pattern().length];
    orb.style.transitionDuration = secs + 's';
    orb.style.transform = `scale(${scale})`;
    let left = secs;
    label.textContent = `${name}\n${left}`;
    label.style.whiteSpace = 'pre-line';
    const tick = () => {
      left--;
      if (left > 0) { label.textContent = `${name}\n${left}`; timer = setTimeout(tick, 1000); }
      else step(i + 1);
    };
    timer = setTimeout(tick, 1000);
  };
  button.dataset.idle = button.textContent;
  button.addEventListener('click', () => {
    if (timer) return stop();
    endAt = Date.now() + (typeof total === 'function' ? total() : total) * 1000;
    button.textContent = 'Stop';
    step(0);
  });
  return { stop };
}
