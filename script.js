const API_KEY = "e5f4584ec5e96c2194b0957b037d5250";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p";
const POSTER_FULL = "/w500";
const POSTER_TINY = "/w92";
const BACKDROP_FULL = "/original";

const genres = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy",
  80: "Crime", 99: "Documentary", 18: "Drama", 10751: "Family",
  14: "Fantasy", 36: "History", 27: "Horror", 10402: "Music",
  9648: "Mystery", 10749: "Romance", 878: "Sci-Fi", 10770: "TV Movie",
  53: "Thriller", 10752: "War", 37: "Western"
};

const rows = [
  { title: "🔥 Trending Now",        endpoint: "/trending/movie/week", pages: 10 },
  { title: "⭐ Top Rated",            endpoint: "/movie/top_rated", pages: 10 },
  { title: "🎬 Now Playing",          endpoint: "/movie/now_playing", pages: 5 },
  { title: "📅 Upcoming",             endpoint: "/movie/upcoming", pages: 5 },
  { title: "💥 Action & Adventure",   endpoint: "/discover/movie", params: "&with_genres=28&sort_by=popularity.desc", pages: 10 },
  { title: "😂 Comedy",               endpoint: "/discover/movie", params: "&with_genres=35&sort_by=popularity.desc", pages: 10 },
  { title: "🎭 Drama",                endpoint: "/discover/movie", params: "&with_genres=18&sort_by=popularity.desc", pages: 10 },
  { title: "🚀 Sci-Fi",               endpoint: "/discover/movie", params: "&with_genres=878&sort_by=popularity.desc", pages: 8 },
  { title: "😱 Horror",               endpoint: "/discover/movie", params: "&with_genres=27&sort_by=popularity.desc", pages: 8 },
  { title: "💕 Romance",              endpoint: "/discover/movie", params: "&with_genres=10749&sort_by=popularity.desc", pages: 8 },
  { title: "🔫 Thriller",             endpoint: "/discover/movie", params: "&with_genres=53&sort_by=popularity.desc", pages: 8 },
  { title: "🎨 Animation",            endpoint: "/discover/movie", params: "&with_genres=16&sort_by=popularity.desc", pages: 8 },
  { title: "🏆 Award Winners",        endpoint: "/discover/movie", params: "&sort_by=vote_average.desc&vote_count.gte=5000", pages: 8 },
  { title: "🔍 Mystery",              endpoint: "/discover/movie", params: "&with_genres=9648&sort_by=popularity.desc", pages: 6 },
  { title: "🎭 Crime",                endpoint: "/discover/movie", params: "&with_genres=80&sort_by=popularity.desc", pages: 8 },
  { title: "📚 Documentaries",        endpoint: "/discover/movie", params: "&with_genres=99&sort_by=popularity.desc", pages: 6 },
  { title: "⚔️ War",                  endpoint: "/discover/movie", params: "&with_genres=10752&sort_by=popularity.desc", pages: 5 },
  { title: "🤠 Western",              endpoint: "/discover/movie", params: "&with_genres=37&sort_by=popularity.desc", pages: 5 },
  { title: "🧙 Fantasy",              endpoint: "/discover/movie", params: "&with_genres=14&sort_by=popularity.desc", pages: 8 },
  { title: "👨‍👩‍👧‍👦 Family",               endpoint: "/discover/movie", params: "&with_genres=10751&sort_by=popularity.desc", pages: 6 },
  { title: "📖 History",              endpoint: "/discover/movie", params: "&with_genres=36&sort_by=popularity.desc", pages: 5 },
  { title: "🎵 Music",                endpoint: "/discover/movie", params: "&with_genres=10402&sort_by=popularity.desc", pages: 5 },
  { title: "🎬 90s Classics",         endpoint: "/discover/movie", params: "&primary_release_date.gte=1990-01-01&primary_release_date.lte=1999-12-31&sort_by=popularity.desc", pages: 6 },
  { title: "🍿 2000s Hits",           endpoint: "/discover/movie", params: "&primary_release_date.gte=2000-01-01&primary_release_date.lte=2009-12-31&sort_by=popularity.desc", pages: 6 },
  { title: "🌟 2010s Blockbusters",   endpoint: "/discover/movie", params: "&primary_release_date.gte=2010-01-01&primary_release_date.lte=2019-12-31&sort_by=revenue.desc", pages: 6 },
  { title: "💎 Hidden Gems",          endpoint: "/discover/movie", params: "&vote_average.gte=7.5&vote_count.gte=500&vote_count.lte=5000&sort_by=vote_average.desc", pages: 6 },
  { title: "🇰🇷 Korean Movies",       endpoint: "/discover/movie", params: "&with_original_language=ko&sort_by=popularity.desc", pages: 5 },
  { title: "🇯🇵 Japanese Movies",      endpoint: "/discover/movie", params: "&with_original_language=ja&sort_by=popularity.desc", pages: 5 },
  { title: "🇮🇳 Bollywood",            endpoint: "/discover/movie", params: "&with_original_language=hi&sort_by=popularity.desc", pages: 5 },
  { title: "🇫🇷 French Cinema",        endpoint: "/discover/movie", params: "&with_original_language=fr&sort_by=popularity.desc", pages: 5 },
  { title: "🇪🇸 Spanish Movies",       endpoint: "/discover/movie", params: "&with_original_language=es&sort_by=popularity.desc", pages: 5 },
  { title: "💰 Box Office Hits",      endpoint: "/discover/movie", params: "&sort_by=revenue.desc", pages: 8 },
];

const el = id => document.getElementById(id);

const navbar          = el("navbar");
const heroBg          = el("hero-bg");
const heroVidBox      = el("hero-video-container");
const heroTitleEl     = el("hero-title");
const heroDescEl      = el("hero-desc");
const heroMetaEl      = el("hero-meta");
const playBtn         = el("hero-play");
const infoBtn         = el("hero-info");
const heroListBtn     = el("hero-add-list");
const muteBtn         = el("hero-mute-btn");
const mainContent     = el("content");
const modalBg         = el("modal-overlay");
const modalCloseBtn   = el("modal-close");
const modalVid        = el("modal-video");
const modalTitleEl    = el("modal-title");
const modalMetaEl     = el("modal-meta");
const modalDescEl     = el("modal-description");
const modalBadgesEl   = el("modal-badges");
const modalListBtn    = el("modal-add-list");
const similarContainer = el("similar-grid");
const similarBox      = el("similar-section");
const searchBtn       = el("search-toggle");
const searchWrap      = el("search-box");
const searchField     = el("search-input");
const searchPanel     = el("search-results-overlay");
const searchResults   = el("search-results-grid");
const emptySearch     = el("no-results");
const hamburger       = el("mobile-menu-btn");
const navMenu         = el("nav-links");
const toastEl         = el("toast");
const themeBtn        = el("theme-toggle");
const langPicker      = el("lang-selector");
const pwaBannerEl     = el("pwa-banner");

let movieCache = new Map();
let featured = null;
let lang = localStorage.getItem("sf_lang") || "en-US";
let isMuted = true;
let activeModal = null;
let rowDataMap = {};

function getMyList() {
  try { return JSON.parse(localStorage.getItem("sf_watchlist")) || []; }
  catch { return []; }
}

function saveMyList(list) {
  localStorage.setItem("sf_watchlist", JSON.stringify(list));
}

function isOnMyList(id) {
  return getMyList().includes(id);
}

function toggleMyList(id) {
  let list = getMyList();
  const wasOnList = list.includes(id);

  if (wasOnList) {
    list = list.filter(x => x !== id);
    showToast("Removed from My List");
  } else {
    list.push(id);
    showToast("Added to My List ✓");
  }

  saveMyList(list);
  refreshListButtons(id);
}

function refreshListButtons(id) {
  const onList = isOnMyList(id);

  document.querySelectorAll(`.card-btn-list[data-id="${id}"]`).forEach(b => {
    b.classList.toggle("in-list", onList);
  });

  if (featured && featured.id === id) {
    heroListBtn.classList.toggle("in-list", onList);
  }

  if (activeModal && activeModal.id === id) {
    modalListBtn.classList.toggle("in-list", onList);
  }
}

function getHistory() {
  try { return JSON.parse(localStorage.getItem("sf_history")) || []; }
  catch { return []; }
}

function addToHistory(id) {
  let history = getHistory();
  history = history.filter(x => x !== id);
  history.unshift(id);
  if (history.length > 30) history.length = 30;
  localStorage.setItem("sf_history", JSON.stringify(history));
}

const fetchCache = {};

async function apiFetch(url) {
  if (fetchCache[url]) return fetchCache[url];

  try {
    const saved = sessionStorage.getItem(url);
    if (saved) {
      const parsed = JSON.parse(saved);
      fetchCache[url] = parsed;
      return parsed;
    }
  } catch {}

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    fetchCache[url] = data;
    try { sessionStorage.setItem(url, JSON.stringify(data)); } catch {}
    return data;
  } catch (err) {
    console.warn("API fetch failed:", url, err);
    return { results: [] };
  }
}

async function tmdb(endpoint, extraParams = "", page = 1) {
  const joiner = endpoint.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${endpoint}${joiner}api_key=${API_KEY}&language=${lang}&page=${page}${extraParams}`;
  return apiFetch(url);
}

function validateApiKey() {
  if (!API_KEY || API_KEY === "YOUR_TMDB_API_KEY_HERE") {
    document.querySelector(".hero").style.display = "none";
    mainContent.style.marginTop = `calc(var(--nav-h) + 20px)`;
    mainContent.innerHTML = `
      <div style="text-align:center; padding:120px 20px 60px; max-width:600px; margin:0 auto;">
        <h2 style="color:var(--red); font-size:2rem; margin-bottom:20px;">⚠️ API Key Missing</h2>
        <p style="color:var(--fg-dim); font-size:1.05rem; line-height:1.7; margin-bottom:24px;">
          You need a <strong>free</strong> TMDB API key to load movies.
        </p>
        <div style="background:var(--bg-raised); border:1px solid var(--border); border-radius:12px; padding:28px; text-align:left;">
          <h3 style="color:var(--fg-bright); margin-bottom:16px;">Quick setup (takes like 2 min):</h3>
          <ol style="color:var(--fg-dim); line-height:2.2; padding-left:20px;">
            <li>Sign up at <a href="https://www.themoviedb.org/signup" target="_blank" style="color:var(--red);">themoviedb.org</a></li>
            <li>Go to Settings → API → Create → Developer</li>
            <li>Copy your <strong>API Key (v3 auth)</strong></li>
            <li>Paste it on line 1 of <code style="background:rgba(128,128,128,0.2); padding:2px 8px; border-radius:4px;">script.js</code></li>
          </ol>
        </div>
      </div>`;
    return false;
  }
  return true;
}

async function getTrailer(movieId) {
  const data = await tmdb(`/movie/${movieId}/videos`, "&language=en-US");
  if (!data.results) return null;

  return (
    data.results.find(v => v.site === "YouTube" && v.type === "Trailer" && v.official) ||
    data.results.find(v => v.site === "YouTube" && v.type === "Trailer") ||
    data.results.find(v => v.site === "YouTube" && v.type === "Teaser") ||
    data.results.find(v => v.site === "YouTube")
  )?.key || null;
}

async function getSimilar(movieId) {
  const data = await tmdb(`/movie/${movieId}/similar`);
  return (data.results || [])
    .map(normalize)
    .filter(m => m.poster)
    .slice(0, 12);
}

function normalize(raw) {
  const rating = raw.vote_average;
  return {
    id: raw.id,
    title: raw.title || raw.original_title || "Untitled",
    year: (raw.release_date || "").substring(0, 4),
    rating: rating ? rating.toFixed(1) : "N/A",
    match: rating ? Math.min(99, Math.round(rating * 10 + Math.random() * 5)) + "%" : "—",
    genres: (raw.genre_ids || []).map(gid => genres[gid]).filter(Boolean),
    description: raw.overview || "No description available.",
    poster: raw.poster_path ? `${IMG}${POSTER_FULL}${raw.poster_path}` : null,
    thumb: raw.poster_path ? `${IMG}${POSTER_TINY}${raw.poster_path}` : null,
    backdrop: raw.backdrop_path ? `${IMG}${BACKDROP_FULL}${raw.backdrop_path}` : null,
    popularity: raw.popularity || 0,
    votes: raw.vote_count || 0,
    score: raw.vote_average || 0,
  };
}

function setupHero(movieList) {
  const good = movieList.filter(m => m.backdrop && m.score >= 7);
  featured = good[Math.floor(Math.random() * Math.min(10, good.length))] || movieList[0];

  heroBg.style.backgroundImage = `url(${featured.backdrop})`;
  setTimeout(() => heroBg.classList.add("loaded"), 100);

  heroTitleEl.textContent = featured.title;
  heroDescEl.textContent = featured.description;
  heroMetaEl.innerHTML = `
    <span class="rating">${featured.rating} ★</span>
    <span class="year">${featured.year}</span>
    <span class="genre">${featured.genres.slice(0, 3).join(" · ")}</span>
  `;

  heroListBtn.classList.toggle("in-list", isOnMyList(featured.id));
  playBtn.onclick = () => openMovie(featured);
  infoBtn.onclick = () => openMovie(featured);
  heroListBtn.onclick = () => toggleMyList(featured.id);

  setTimeout(startHeroTrailer, 3000);
}

async function startHeroTrailer() {
  if (!featured) return;
  const ytId = await getTrailer(featured.id);
  if (!ytId) return;

  heroVidBox.innerHTML = `
    <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playlist=${ytId}&modestbranding=1&iv_load_policy=3&disablekb=1"
      allow="autoplay; encrypted-media" allowfullscreen></iframe>
  `;

  setTimeout(() => {
    heroVidBox.classList.add("active");
    heroBg.classList.add("fade-out");
    muteBtn.classList.add("visible");
  }, 1000);
}

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  muteBtn.classList.toggle("unmuted", !isMuted);
  const frame = heroVidBox.querySelector("iframe");
  if (frame) {
    frame.src = frame.src.replace(/mute=[01]/, `mute=${isMuted ? 1 : 0}`);
  }
});

function buildRow(title, movieList, idx) {
  if (!movieList.length) return null;

  const section = document.createElement("section");
  section.className = "movie-row";
  section.dataset.rowIndex = idx;

  section.innerHTML = `
    <div class="row-header">
      <h2 class="row-title">${title}</h2>
      <select class="row-sort" title="Sort">
        <option value="default">Default</option>
        <option value="rating-desc">Rating ↓</option>
        <option value="rating-asc">Rating ↑</option>
        <option value="year-desc">Newest</option>
        <option value="year-asc">Oldest</option>
        <option value="az">A–Z</option>
        <option value="za">Z–A</option>
      </select>
    </div>
    <div class="row-container">
      <button class="row-arrow left" aria-label="Scroll left">‹</button>
      <div class="row-slider">${movieList.map(movieCard).join("")}</div>
      <button class="row-arrow right" aria-label="Scroll right">›</button>
    </div>
  `;

  const slider = section.querySelector(".row-slider");
  section.querySelector(".row-arrow.left").onclick  = () => slider.scrollBy({ left: -600, behavior: "smooth" });
  section.querySelector(".row-arrow.right").onclick = () => slider.scrollBy({ left: 600, behavior: "smooth" });

  enableSwipe(slider);
  wireCardClicks(section);

  section.querySelector(".row-sort").addEventListener("change", function() {
    const sorted = sortList([...movieList], this.value);
    slider.innerHTML = sorted.map(movieCard).join("");
    wireCardClicks(section);
    lazyLoadImages(section);
  });

  return section;
}

function sortList(list, by) {
  switch (by) {
    case "rating-desc": return list.sort((a,b) => b.score - a.score);
    case "rating-asc":  return list.sort((a,b) => a.score - b.score);
    case "year-desc":   return list.sort((a,b) => (b.year||0) - (a.year||0));
    case "year-asc":    return list.sort((a,b) => (a.year||0) - (b.year||0));
    case "az":          return list.sort((a,b) => a.title.localeCompare(b.title));
    case "za":          return list.sort((a,b) => b.title.localeCompare(a.title));
    default:            return list;
  }
}

function wireCardClicks(container) {
  container.querySelectorAll(".movie-card").forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest(".card-btn-list")) return;
      const movie = movieCache.get(parseInt(card.dataset.id));
      if (movie) openMovie(movie);
    });
  });

  container.querySelectorAll(".card-btn-list").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleMyList(parseInt(btn.dataset.id));
    });
  });
}

function enableSwipe(slider) {
  let startX, startScroll, dragging = false;

  slider.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startScroll = slider.scrollLeft;
    dragging = true;
  }, { passive: true });

  slider.addEventListener("touchmove", e => {
    if (!dragging) return;
    slider.scrollLeft = startScroll + (startX - e.touches[0].clientX);
  }, { passive: true });

  slider.addEventListener("touchend", () => dragging = false, { passive: true });
}

function lazyLoadImages(container) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const img = entry.target;
      const full = new Image();
      full.onload = () => {
        img.src = img.dataset.full;
        img.classList.replace("loading", "loaded");
      };
      full.src = img.dataset.full;
      observer.unobserve(img);
    }
  }, { rootMargin: "200px" });

  container.querySelectorAll(".movie-card-img[data-full]").forEach(img => {
    observer.observe(img);
  });
}

function movieCard(movie) {
  const onList = isOnMyList(movie.id);
  const fallback = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22300%22><rect fill=%22%23222%22 width=%22200%22 height=%22300%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%23666%22 text-anchor=%22middle%22 dy=%22.35em%22 font-size=%2212%22>${encodeURIComponent(movie.title.slice(0,20))}</text></svg>`;

  return `
    <div class="movie-card" data-id="${movie.id}" title="${movie.title}">
      <span class="card-badge trailer">Trailer</span>
      <img class="movie-card-img loading"
           src="${movie.thumb || fallback}"
           data-full="${movie.poster || fallback}"
           alt="${movie.title}" loading="lazy"
           onerror="this.src='${fallback}'">
      <div class="card-play-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      </div>
      <div class="card-overlay">
        <div class="card-title">${movie.title}</div>
        <div class="card-info">
          <span class="match">${movie.match}</span>
          <span>${movie.year}</span>
          <span>${movie.rating} ★</span>
        </div>
        <div class="card-actions">
          <button class="card-btn card-btn-list ${onList ? "in-list" : ""}"
                  data-id="${movie.id}"
                  title="${onList ? "Remove from list" : "Add to list"}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              ${onList
                ? '<polyline points="20 6 9 17 4 12"/>'
                : '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'}
            </svg>
          </button>
        </div>
      </div>
    </div>`;
}

async function openMovie(movie) {
  activeModal = movie;
  addToHistory(movie.id);

  modalTitleEl.textContent = movie.title;
  modalMetaEl.innerHTML = `
    <span class="match">${movie.match} Match</span>
    <span class="year">${movie.year}</span>
    <span class="badge-hd">HD</span>
  `;
  modalDescEl.textContent = movie.description;
  modalBadgesEl.innerHTML =
    movie.genres.map(g => `<span>${g}</span>`).join("") +
    `<span style="background:rgba(229,9,20,0.2); color:var(--red);">Trailer</span>`;

  modalListBtn.classList.toggle("in-list", isOnMyList(movie.id));
  modalListBtn.onclick = () => toggleMyList(movie.id);

  modalVid.innerHTML = `
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#000;">
      <div class="spinner" style="width:48px;height:48px;border:3px solid rgba(255,255,255,0.1);border-top-color:var(--red);border-radius:50%;animation:spin 0.8s linear infinite;"></div>
    </div>`;

  modalBg.classList.add("active");
  document.body.style.overflow = "hidden";

  const [ytId, similar] = await Promise.all([
    getTrailer(movie.id),
    getSimilar(movie.id)
  ]);

  if (ytId) {
    modalVid.innerHTML = `
      <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1"
        allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
        allowfullscreen title="${movie.title}"></iframe>`;
  } else {
    modalVid.innerHTML = `
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;color:#999;gap:16px;">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <p style="font-size:1.1rem;">Trailer not available</p>
        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + " trailer")}"
           target="_blank"
           style="color:var(--red); text-decoration:none; font-size:0.9rem; border:1px solid var(--red); padding:8px 20px; border-radius:6px;">
          Search YouTube →</a>
      </div>`;
  }

  if (similar.length) {
    similar.forEach(m => movieCache.set(m.id, m));
    similarContainer.innerHTML = similar.map(movieCard).join("");
    similarBox.style.display = "";
    wireCardClicks(similarBox);
    lazyLoadImages(similarBox);
  } else {
    similarBox.style.display = "none";
  }
}

function closeModal() {
  modalBg.classList.remove("active");
  document.body.style.overflow = "";
  activeModal = null;
  setTimeout(() => {
    modalVid.innerHTML = "";
    similarContainer.innerHTML = "";
  }, 350);
}

modalCloseBtn.addEventListener("click", closeModal);
modalBg.addEventListener("click", e => { if (e.target === modalBg) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeModal(); closeSearch(); }
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

let searchTimer = null;

searchBtn.addEventListener("click", () => {
  searchWrap.classList.toggle("open");
  if (searchWrap.classList.contains("open")) {
    searchField.focus();
  } else {
    searchField.value = "";
    closeSearch();
  }
});

searchField.addEventListener("input", () => {
  clearTimeout(searchTimer);
  const query = searchField.value.trim();

  if (query.length < 2) {
    closeSearch();
    return;
  }

  searchTimer = setTimeout(async () => {
    const data = await tmdb("/search/movie", `&query=${encodeURIComponent(query)}`);
    const matches = data.results.map(normalize).filter(m => m.poster);

    matches.forEach(m => movieCache.set(m.id, m));

    searchResults.innerHTML = matches.map(movieCard).join("");
    emptySearch.classList.toggle("show", !matches.length);
    searchPanel.classList.add("active");

    wireCardClicks(searchResults);
    lazyLoadImages(searchResults);
  }, 400);
});

function closeSearch() {
  searchPanel.classList.remove("active");
  emptySearch.classList.remove("show");
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("sf_theme", theme);
}

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(`Switched to ${next} mode`);
});

applyTheme(localStorage.getItem("sf_theme") || "dark");

langPicker.value = lang;

langPicker.addEventListener("change", () => {
  lang = langPicker.value;
  localStorage.setItem("sf_lang", lang);

  for (const key in fetchCache) delete fetchCache[key];
  try { sessionStorage.clear(); } catch {}

  featured = null;
  heroVidBox.innerHTML = "";
  heroVidBox.classList.remove("active");
  heroBg.classList.remove("fade-out");
  muteBtn.classList.remove("visible");

  loadEverything();
  showToast(`Language → ${langPicker.options[langPicker.selectedIndex].text}`);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", async e => {
    e.preventDefault();
    const filter = link.dataset.filter;

    document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");
    navMenu.classList.remove("mobile-open");

    if (filter === "all") {
      document.querySelector(".hero").style.display = "";
      mainContent.style.marginTop = "-60px";
      loadEverything();
      showToast("Showing all movies");
      return;
    }

    if (filter === "mylist") {
      showMyListView();
      return;
    }

    const genreIds = { trending: null, action: 28, comedy: 35, drama: 18, scifi: 878 };
    const label = filter === "scifi" ? "Sci-Fi" : filter[0].toUpperCase() + filter.slice(1);

    document.querySelector(".hero").style.display = "none";
    mainContent.style.marginTop = `calc(var(--nav-h) + 20px)`;

    mainContent.innerHTML = `
      <div class="category-header"><h2>${label} Movies</h2></div>
      <div class="infinite-loader"><div class="spinner"></div>Loading...</div>`;

    let results = [];
    for (let p = 1; p <= 5; p++) {
      const data = filter === "trending"
        ? await tmdb("/trending/movie/week", "", p)
        : await tmdb("/discover/movie", `&with_genres=${genreIds[filter]}&sort_by=popularity.desc`, p);
      results.push(...data.results.map(normalize).filter(m => m.poster));
    }

    const seen = new Set();
    results = results.filter(m => {
      if (seen.has(m.id)) return false;
      seen.add(m.id);
      return true;
    });
    results.forEach(m => movieCache.set(m.id, m));

    mainContent.innerHTML = `
      <div class="category-header"><h2>${label} Movies (${results.length})</h2></div>
      <div class="filtered-grid">${results.map(movieCard).join("")}</div>`;

    wireCardClicks(mainContent);
    lazyLoadImages(mainContent);
    showToast(`${results.length} ${label} movies`);

    setupInfiniteScroll(filter, 5, results, genreIds);
  });
});

function showMyListView() {
  document.querySelector(".hero").style.display = "none";
  mainContent.style.marginTop = `calc(var(--nav-h) + 20px)`;

  const list = getMyList();
  const movies = list.map(id => movieCache.get(id)).filter(Boolean);

  if (!movies.length) {
    mainContent.innerHTML = `
      <div class="category-header"><h2>My List</h2></div>
      <div class="empty-list">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        <h3>Your list is empty</h3>
        <p>Click the + button on any movie to save it here.</p>
      </div>`;
    return;
  }

  mainContent.innerHTML = `
    <div class="category-header"><h2>My List (${movies.length})</h2></div>
    <div class="filtered-grid">${movies.map(movieCard).join("")}</div>`;

  wireCardClicks(mainContent);
  lazyLoadImages(mainContent);
}

function setupInfiniteScroll(filter, startPage, existing, genreIds) {
  let page = startPage;
  let busy = false;
  const seen = new Set(existing.map(m => m.id));

  const onScroll = async () => {
    if (busy || page >= 20) return;

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 500;
    if (!nearBottom) return;

    busy = true;
    page++;

    const loader = document.createElement("div");
    loader.className = "infinite-loader";
    loader.innerHTML = '<div class="spinner"></div>Loading more...';
    mainContent.appendChild(loader);

    const data = filter === "trending"
      ? await tmdb("/trending/movie/week", "", page)
      : await tmdb("/discover/movie", `&with_genres=${genreIds[filter]}&sort_by=popularity.desc`, page);

    const fresh = data.results.map(normalize).filter(m => m.poster && !seen.has(m.id));
    fresh.forEach(m => { seen.add(m.id); movieCache.set(m.id, m); });

    loader.remove();

    if (fresh.length) {
      const grid = mainContent.querySelector(".filtered-grid");
      const heading = mainContent.querySelector(".category-header h2");
      if (grid) {
        grid.insertAdjacentHTML("beforeend", fresh.map(movieCard).join(""));
        wireCardClicks(grid);
        lazyLoadImages(grid);
      }
      if (heading) heading.textContent = heading.textContent.replace(/\(\d+\)/, `(${seen.size})`);
    }

    busy = false;
    if (page >= 20) window.removeEventListener("scroll", onScroll);
  };

  if (window._scrollHandler) window.removeEventListener("scroll", window._scrollHandler);
  window._scrollHandler = onScroll;
  window.addEventListener("scroll", onScroll);
}

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("mobile-open");
});

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => toastEl.classList.remove("show"), 2500);
}

function showSkeletons(count) {
  mainContent.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const s = document.createElement("section");
    s.className = "movie-row";
    s.innerHTML = `
      <h2 class="row-title" style="width:200px;height:20px;background:var(--bg-card);border-radius:4px;">&nbsp;</h2>
      <div class="row-slider" style="padding:10px 0 20px;">
        ${Array(10).fill('<div class="skeleton skeleton-card"></div>').join("")}
      </div>`;
    mainContent.appendChild(s);
  }
}

async function loadEverything() {
  showSkeletons(rows.length);
  mainContent.innerHTML = "";
  rowDataMap = {};

  const history = getHistory();
  const watched = history.map(id => movieCache.get(id)).filter(Boolean);
  if (watched.length) {
    const cwRow = buildRow("⏩ Continue Watching", watched, -1);
    if (cwRow) {
      mainContent.appendChild(cwRow);
      lazyLoadImages(cwRow);
    }
  }

  let idx = 0;
  for (const config of rows) {
    const i = idx++;
    loadSingleRow(config, i).catch(err => console.warn("Failed to load row:", config.title, err));
    await sleep(100);
  }
}

async function loadSingleRow(config, idx) {
  let movieList = [];

  for (let p = 1; p <= (config.pages || 1); p++) {
    const data = await tmdb(config.endpoint, config.params || "", p);
    movieList.push(...data.results.map(normalize).filter(m => m.poster));
  }

  const seen = new Set();
  movieList = movieList.filter(m => {
    if (seen.has(m.id)) return false;
    seen.add(m.id);
    return true;
  });

  movieList.forEach(m => movieCache.set(m.id, m));
  rowDataMap[idx] = movieList;

  if (!featured && movieList.length) setupHero(movieList);

  const rowElement = buildRow(config.title, movieList, idx);
  if (rowElement) {
    mainContent.appendChild(rowElement);
    lazyLoadImages(rowElement);
  }

  const footer = document.querySelector(".footer p");
  if (footer) {
    footer.textContent = `© 2026 StreamFlix · ${movieCache.size} movies loaded · Powered by TMDB`;
  }
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

let installPrompt = null;

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installPrompt = e;
  if (!localStorage.getItem("sf_pwa_nope")) {
    pwaBannerEl.classList.add("show");
  }
});

el("pwa-install-btn").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  const choice = await installPrompt.userChoice;
  if (choice.outcome === "accepted") showToast("StreamFlix installed! 🎉");
  installPrompt = null;
  pwaBannerEl.classList.remove("show");
});

el("pwa-dismiss-btn").addEventListener("click", () => {
  pwaBannerEl.classList.remove("show");
  localStorage.setItem("sf_pwa_nope", "1");
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .catch(err => console.log("SW registration failed:", err));
}

if (validateApiKey()) {
  loadEverything();
}
