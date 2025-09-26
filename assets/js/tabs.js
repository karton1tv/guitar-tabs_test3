// База данных (остаётся без изменений)
const tabsDatabase = [
  {
    id: "kino-zvezda",
    title: "Звезда по имени Солнце",
    artist: "Кино",
    difficulty: ["beginner"],
    tuning: ["standard"],
    capo: ["without"],
    genre: ["rock"]
  },
  {
    id: "lube-kon",
    title: "Конь",
    artist: "Любэ",
    difficulty: ["intermediate"],
    tuning: ["half-step-down"],
    capo: ["with"],
    genre: ["rock", "folk"]
  },
  {
    id: "lyube-kombat",
    title: "Комбат",
    artist: "Любэ",
    difficulty: ["absolute-beginner"],
    tuning: ["standard"],
    capo: ["without"],
    genre: ["folk"]
  }
];

// Вспомогательные функции
function getDifficultyLabel(key) {
  const map = {
    'absolute-beginner': 'Абсолютный новичок',
    'beginner': 'Начинающий',
    'intermediate': 'Средний',
    'advanced': 'Продвинутый'
  };
  return map[key] || key;
}

function getTuningLabel(key) {
  const map = {
    'standard': 'Стандартный',
    'half-step-down': 'Опущенный на полтона',
    'drop-c': 'Drop C'
  };
  return map[key] || key;
}

function getCapoLabel(value) {
  return value === 'with' ? 'С каподастром' : 'Без каподастра';
}

function getGenreLabel(key) {
  const map = {
    'rock': 'Рок',
    'metal': 'Металл',
    'pop': 'Поп',
    'folk': 'Фолк'
  };
  return map[key] || key;
}

// Сохранение фильтров в sessionStorage
function saveFiltersToStorage() {
  const filters = { difficulty: [], tuning: [], capo: [], genre: [] };
  document.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
    filters[cb.dataset.filter].push(cb.value);
  });
  sessionStorage.setItem('guitarTabsFilters', JSON.stringify(filters));
}

// Восстановление фильтров из sessionStorage
function restoreFiltersFromStorage() {
  const saved = sessionStorage.getItem('guitarTabsFilters');
  if (!saved) return;

  const filters = JSON.parse(saved);
  for (const [key, values] of Object.entries(filters)) {
    values.forEach(val => {
      const checkbox = document.querySelector(`input[data-filter="${key}"][value="${val}"]`);
      if (checkbox) checkbox.checked = true;
    });
  }
}

// Рендер карточек
function renderTabs(tabs) {
  const container = document.getElementById('songs-grid');
  container.innerHTML = tabs.map(song => `
    <div class="song-card">
      <a href="../songs/tabs/${song.id}.html" 
         onclick="sessionStorage.setItem('lastSongFilters', sessionStorage.getItem('guitarTabsFilters'))">
        <img src="../assets/images/tabs/${song.id}-preview.jpg" onerror="this.src='../assets/images/placeholder.jpg'">
        <h3>${song.title}</h3>
        <div class="meta">${song.artist}</div>
        <div class="song-features">
          <span>Сложность: ${getDifficultyLabel(song.difficulty[0])}</span>
          <span>Строй: ${getTuningLabel(song.tuning[0])}</span>
          <span>${getCapoLabel(song.capo[0])}</span>
          <span>Жанр: ${song.genre.map(g => getGenreLabel(g)).join(', ')}</span>
        </div>
      </a>
    </div>
  `).join('');
}

// Фильтрация
function applyFilters() {
  const filters = { difficulty: [], tuning: [], capo: [], genre: [] };
  document.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
    filters[cb.dataset.filter].push(cb.value);
  });

  const filtered = tabsDatabase.filter(song => {
    const f = filters;
    return (
      (f.difficulty.length === 0 || f.difficulty.some(v => song.difficulty.includes(v))) &&
      (f.tuning.length === 0 || f.tuning.some(v => song.tuning.includes(v))) &&
      (f.capo.length === 0 || f.capo.some(v => song.capo.includes(v))) &&
      (f.genre.length === 0 || f.genre.some(v => song.genre.includes(v)))
    );
  });

  renderTabs(filtered);
  saveFiltersToStorage(); // Сохраняем при каждом изменении
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  restoreFiltersFromStorage(); // Восстанавливаем чекбоксы
  applyFilters(); // Применяем фильтры

  // Навешиваем обработчики
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });
});