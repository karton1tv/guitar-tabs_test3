const chordsDatabase = [
  {
    id: "kino-zvezda",
    title: "Звезда по имени Солнце",
    artist: "Кино",
    themes: ["кино"],
    performers: ["Кино"]
  },
  {
    id: "ddt-dojd",
    title: "Дождь",
    artist: "ДДТ",
    themes: ["армейские"],
    performers: ["ДДТ"]
  },
  {
    id: "lyube-kombat",
    title: "Комбат",
    artist: "Любэ",
    themes: ["армейские", "дворовые"],
    performers: ["Любэ"]
  },
  {
  id: "kino-gruppa-krovi",
  title: "Группа крови",
  artist: "Кино",
  themes: ["рок"],
  performers: ["Кино"]
},
{
  id: "ddt-osen",
  title: "Осень",
  artist: "ДДТ",
  themes: ["армейские"],
  performers: ["ДДТ"]
},
{
  id: "nautilus-chep",
  title: "Скованные одной цепью",
  artist: "Наутилус Помпилиус",
  themes: ["кино"],
  performers: ["Наутилус Помпилиус"]
},
// {
//   id: "bi-2-compromis",
//   title: "Компромисс",
//   artist: "Би-2",
//   themes: ["рок"],
//   performers: ["Би-2"]
// },
{
  id: "kino-vosmiklassnitsa",
  title: "Восьмиклассница",
  artist: "Кино",
  themes: ["дворовые"],
  performers: ["Кино"]
},
{
  id: "kis-kamnem-po-golove",
  title: "Камнем по голове",
  artist: "Король и Шут",
  themes: ["рок"],
  performers: ["Король и Шут"]
},
{
  id: "ac-dc-highway",
  title: "Highway to Hell",
  artist: "AC/DC",
  themes: ["рок"],
  performers: ["AC/DC"]
},
// {
//   id: "bi-2-glaza",
//   title: "Ее глаза",
//   artist: "Би-2",
//   themes: ["рок"],
//   performers: ["Би-2"]
// },
{
  id: "lyube-kon",
  title: "Конь",
  artist: "Любэ",
  themes: ["армейские", "дворовые"],
  performers: ["Любэ"]
},
{
  id: "kino-peremen",
  title: "Перемен",
  artist: "Кино",
  themes: ["рок"],
  performers: ["Кино"]
}
];

// Сохранение состояния
function saveChordsState() {
  const search = document.getElementById('search-input').value;
  const filters = { theme: [], performer: [] };
  document.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
    filters[cb.dataset.filter].push(cb.value);
  });
  sessionStorage.setItem('chordsPageState', JSON.stringify({ search, filters }));
}

// Восстановление состояния
function restoreChordsState() {
  const saved = sessionStorage.getItem('chordsPageState');
  if (!saved) return;

  const { search, filters } = JSON.parse(saved);
  document.getElementById('search-input').value = search || '';

  Object.entries(filters).forEach(([key, values]) => {
    values.forEach(val => {
      const cb = document.querySelector(`input[data-filter="${key}"][value="${val}"]`);
      if (cb) cb.checked = true;
    });
  });
}

// Рендер списка
function renderSongs(songs) {
  const container = document.getElementById('songs-list');
  container.innerHTML = songs.map(song => `
    <div class="song-item">
      <a href="../songs/chords/${song.id}.html"
         onclick="sessionStorage.setItem('lastChordsFilters', sessionStorage.getItem('chordsPageState'))">
        ${song.artist} — ${song.title}
      </a>
    </div>
  `).join('');
}

// Фильтрация
function applyFilters() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const themes = Array.from(document.querySelectorAll('input[data-filter="theme"]:checked')).map(cb => cb.value);
  const performers = Array.from(document.querySelectorAll('input[data-filter="performer"]:checked')).map(cb => cb.value);

  const filtered = chordsDatabase.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(query) || song.artist.toLowerCase().includes(query);
    const matchesTheme = themes.length === 0 || themes.some(t => song.themes.includes(t));
    const matchesPerformer = performers.length === 0 || performers.includes(song.artist);
    return matchesSearch && matchesTheme && matchesPerformer;
  });

  renderSongs(filtered);
  saveChordsState();
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  restoreChordsState();
  applyFilters();

  document.getElementById('search-input').addEventListener('input', applyFilters);
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });
});