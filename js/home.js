(function () {
  document.title = "Le Diner des Blagues";
  const root = document.documentElement;
  const stored = localStorage.getItem("blagues-theme");
  if (stored) root.dataset.theme = stored;

  const frame = document.querySelector("#contentFrame");
  const audioButton = document.querySelector("[data-audio-toggle]");
  const moodButton = document.querySelector("[data-audio-mood]");
  const status = document.querySelector("[data-audio-status]");
  const musicPopupUrl = "Musique/index.html";
  let ctx;
  let timer;
  let playing = false;
  let mood = 0;

  function placeSocialMenu() {
    const menu = document.querySelector(".social-menu");
    if (!menu) return;
    const rules = {
      position: "relative",
      left: "auto",
      right: "auto",
      top: "auto",
      bottom: "auto",
      transform: "none",
      margin: "12px auto",
      maxWidth: "min(92vw, 620px)",
      zIndex: "30",
      background: "rgba(35, 43, 50, 0.78)",
      border: "1px solid rgba(255, 255, 255, 0.56)",
      boxShadow: "0 12px 28px rgba(0, 0, 0, 0.18)"
    };
    Object.entries(rules).forEach(([property, value]) => {
      menu.style.setProperty(property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`), value, "important");
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.style.setProperty("color", "#ffffff", "important");
      link.style.setProperty("opacity", "1", "important");
      link.style.setProperty("background", "linear-gradient(135deg, #c81535, #00b9c8)", "important");
      link.style.setProperty("text-decoration", "none", "important");
    });
  }

  const scales = [
    [261.63, 329.63, 392.0, 523.25],
    [293.66, 369.99, 440.0, 587.33],
    [246.94, 311.13, 415.3, 493.88]
  ];

  function blip(freq, when, duration) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.045, when + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(when);
    osc.stop(when + duration + 0.02);
  }

  function loop() {
    const now = ctx.currentTime;
    scales[mood].forEach((freq, index) => blip(freq, now + index * 0.18, 0.16));
  }

  function start() {
    ctx ||= new AudioContext();
    loop();
    timer = setInterval(loop, 960);
    playing = true;
    audioButton.classList.add("is-playing");
    status.textContent = "Musique locale active";
  }

  function stop() {
    clearInterval(timer);
    playing = false;
    audioButton.classList.remove("is-playing");
    status.textContent = "Musique en pause";
  }

  audioButton?.addEventListener("click", (event) => {
    stop();
    const popup = window.open(
      musicPopupUrl,
      "lecteurMusiquePascal",
      "popup=yes,width=540,height=620,left=120,top=80,resizable=yes,scrollbars=yes"
    );
    if (popup) {
      event.preventDefault();
      popup.focus();
      status.textContent = "Lecteur popup ouvert";
    } else {
      status.textContent = "Ouverture du lecteur";
      if (audioButton.tagName !== "A") {
        window.location.href = musicPopupUrl;
      }
    }
  });
  moodButton?.addEventListener("click", () => {
    const popup = window.open(
      musicPopupUrl,
      "lecteurMusiquePascal",
      "popup=yes,width=540,height=620,left=120,top=80,resizable=yes,scrollbars=yes"
    );
    if (popup) popup.focus();
    status.textContent = "Fenetre musique";
  });

  document.querySelectorAll("[data-load-page]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      frame.src = link.getAttribute("href");
      document.querySelectorAll("[data-load-page]").forEach((item) => item.classList.toggle("is-active", item === link));
      document.querySelector(".portal")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("blagues-theme", next);
  });

  window.addEventListener("message", (event) => {
    if (!event.data || event.data.type !== "music") return;
    if (event.data.command === "stop") stop();
    if (event.data.command === "play" || event.data.command === "mood") moodButton?.click();
  });

  placeSocialMenu();
  window.addEventListener("load", placeSocialMenu);
  setTimeout(placeSocialMenu, 300);
  setTimeout(placeSocialMenu, 1000);
})();
