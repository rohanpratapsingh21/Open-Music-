const container = document.getElementById("tracksContainer");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const themeToggle = document.getElementById("themeToggle");
const loadHotBtn = document.getElementById("loadHotBtn");

let tracks = [];
let favorites = JSON.parse(localStorage.getItem("ow_favs")) || [];

window.handleTracks = function (data) {
  tracks = data;
  renderTracks(tracks);
  loading.style.display = "none";
};

function fetchTracks() {
  loading.style.display = "block";

  const oldScript = document.getElementById("jsonpScript");
  if (oldScript) oldScript.remove();

  const script = document.createElement("script");
  script.id = "jsonpScript";

  // 👇 YAHI LINE CHANGE KARNI HAI
  script.src =
    "https://openwhyd.org/adrien?format=json&limit=20&callback=handleTracks";

  document.body.appendChild(script);
}

// script.src =
//   "https://openwhyd.org/adrien?format=json&limit=20&callback=handleTracks";

//   script.onerror = function () {
//     loading.style.display = "none";
//     container.innerHTML = "<h2>API failed to load</h2>";
//   };

//   document.body.appendChild(script);
// }

function handleTracks(data) {
  tracks = data;
  renderTracks(tracks);
  loading.style.display = "none";
}

function renderTracks(data) {
  container.innerHTML = data
    .map(track => `
      <div class="card">
        <img src="${track.img}" alt="${track.name}" />
        <h3>${track.name}</h3>
        <p>❤️ ${track.nbR || 0} Reposts</p>
        <button onclick="toggleFavorite('${track._id}')">
          ${favorites.includes(track._id) ? '💖 Saved' : '🤍 Save'}
        </button>
      </div>
    `)
    .join("");
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(f => f !== id)
    : [...favorites, id];

  localStorage.setItem("ow_favs", JSON.stringify(favorites));
  renderTracks(tracks);
}

searchInput.addEventListener("input", debounce((e) => {
  const value = e.target.value.toLowerCase();
  const filtered = tracks.filter(track =>
    track.name.toLowerCase().includes(value)
  );
  renderTracks(filtered);
}, 400));

sortSelect.addEventListener("change", (e) => {
  const sorted = [...tracks];
  if (e.target.value === "az") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (e.target.value === "za") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  }
  renderTracks(sorted);
});

loadHotBtn.addEventListener("click", fetchTracks);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

fetchTracks();