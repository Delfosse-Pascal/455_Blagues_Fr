(function () {
  const root = document.documentElement;
  const stored = localStorage.getItem("blagues-theme");
  if (stored) root.dataset.theme = stored;

  function bindTheme() {
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        localStorage.setItem("blagues-theme", next);
      });
    });
  }

  function bindLightbox() {
    const lightbox = document.querySelector("[data-lightbox]");
    if (!lightbox) return;
    const image = lightbox.querySelector("img");
    const caption = lightbox.querySelector("figcaption");
    const close = () => lightbox.classList.remove("is-open");

    document.querySelectorAll("[data-enlarge]").forEach((button) => {
      button.addEventListener("click", () => {
        image.src = button.dataset.full;
        image.alt = button.dataset.title || "Image agrandie";
        caption.textContent = button.dataset.caption || "";
        lightbox.classList.add("is-open");
      });
    });

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target.closest("[data-close-lightbox]")) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  function renderJokes() {
    const list = document.querySelector("[data-joke-list]");
    if (!list || !window.JOKE_DATA) return;
    const search = document.querySelector("[data-joke-search]");
    const randomButton = document.querySelector("[data-random-joke]");
    const counter = document.querySelector("[data-joke-counter]");
    const filters = document.querySelector("[data-joke-filters]");
    let active = "all";

    if (filters) {
      const all = document.createElement("button");
      all.type = "button";
      all.className = "pill is-active";
      all.textContent = "Toutes";
      all.dataset.category = "all";
      filters.appendChild(all);
      window.JOKE_THEMES.forEach((theme) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "pill";
        button.textContent = theme.title;
        button.dataset.category = theme.key;
        filters.appendChild(button);
      });
      filters.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-category]");
        if (!button) return;
        active = button.dataset.category;
        filters.querySelectorAll(".pill").forEach((item) => item.classList.toggle("is-active", item === button));
        draw();
      });
    }

    function draw(forceItems) {
      const query = (search?.value || "").trim().toLowerCase();
      const items = forceItems || window.JOKE_DATA.filter((joke) => {
        const text = `${joke.setup} ${joke.punchline} ${joke.categoryTitle}`.toLowerCase();
        return (active === "all" || joke.category === active) && (!query || text.includes(query));
      });
      list.innerHTML = items.map((joke, index) => `
        <article class="joke-card" style="--delay:${Math.min(index, 24) * 35}ms">
          <span>${joke.categoryTitle}</span>
          <h3>${joke.setup}</h3>
          <p>${joke.punchline}</p>
        </article>
      `).join("");
      if (counter) counter.textContent = `${items.length} blague${items.length > 1 ? "s" : ""} affichée${items.length > 1 ? "s" : ""}`;
    }

    search?.addEventListener("input", () => draw());
    randomButton?.addEventListener("click", () => {
      const shuffled = [...window.JOKE_DATA].sort(() => Math.random() - 0.5).slice(0, 12);
      draw(shuffled);
      if (counter) counter.textContent = "12 blagues tirees au sort";
    });
    draw();
  }

  function renderCategories() {
    const target = document.querySelector("[data-category-grid]");
    if (!target || !window.JOKE_THEMES) return;
    target.innerHTML = window.JOKE_THEMES.map((theme) => {
      const jokes = window.JOKE_DATA.filter((joke) => joke.category === theme.key);
      return `
        <article class="category-panel">
          <strong>${theme.title}</strong>
          <span>${jokes.length} blagues</span>
          <p>${theme.note}</p>
          <q>${jokes[0].setup} ${jokes[0].punchline}</q>
        </article>
      `;
    }).join("");
  }

  function bindJukebox() {
    document.querySelectorAll("[data-music-command]").forEach((button) => {
      button.addEventListener("click", () => {
        const command = button.dataset.musicCommand;
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: "music", command }, "*");
        } else {
          document.body.classList.toggle("local-pulse", command !== "stop");
        }
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") document.querySelector(".jukebox-stage")?.classList.remove("is-expanded");
    });
    document.querySelector("[data-expand-jukebox]")?.addEventListener("click", () => {
      document.querySelector(".jukebox-stage")?.classList.add("is-expanded");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindTheme();
    bindLightbox();
    renderJokes();
    renderCategories();
    bindJukebox();
  });
})();
