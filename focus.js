if (document.getElementById("focus-timer")) {

  let timer;
  let min = 0;
  let sec = 0;

  const minInput = document.getElementById("set-minutes");
  const minEl = document.getElementById("minutes");
  const secEl = document.getElementById("seconds");
  const info = document.getElementById("session-info");
  const soundToggle = document.getElementById("sound-toggle");

  function playBeep() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.value = 500;
    gain.gain.value = 0.15;

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.7);
  }

  function updateDisplay() {
    minEl.textContent = String(min).padStart(2, '0');
    secEl.textContent = String(sec).padStart(2, '0');
  }

  document.getElementById("start-timer").onclick = () => {

    if (min === 0 && sec === 0) {
      min = parseInt(minInput.value);
      if (!min || min <= 0) return;
      sec = 0;
      info.textContent = "";
    }

    clearInterval(timer);
    timer = setInterval(() => {
      if (sec === 0) {
        if (min === 0) {
          clearInterval(timer);

          // 🔔 Sound only if toggle ON
          if (soundToggle.checked) {
            playBeep();
          }

          info.textContent = "🎉 Focus session completed!";
          return;
        }
        min--;
        sec = 59;
      } else {
        sec--;
      }
      updateDisplay();
    }, 1000);
  };

  document.getElementById("pause-timer").onclick = () => clearInterval(timer);

  document.getElementById("reset-timer").onclick = () => {
    clearInterval(timer);
    min = 0;
    sec = 0;
    minInput.value = "";
    info.textContent = "";
    updateDisplay();
  };

  updateDisplay();
}