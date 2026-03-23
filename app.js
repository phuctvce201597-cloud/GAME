const STORAGE_PREFIX = "playverse-arcade";
const BEST_SCORE_KEY = `${STORAGE_PREFIX}:best`;
const RECENT_KEY = `${STORAGE_PREFIX}:recent`;
const FAVORITES_KEY = `${STORAGE_PREFIX}:favorites`;
const PLAY_COUNT_KEY = `${STORAGE_PREFIX}:plays`;
const CHALLENGE_KEY = `${STORAGE_PREFIX}:challenge-history`;

const gameCatalog = [
  {
    id: "galaxy-dodge",
    title: "Galaxy Dodge",
    genre: "Action",
    difficulty: "Dễ làm quen",
    description: "Né thiên thạch trong không gian và sống sót càng lâu càng tốt.",
    controls: [
      "Dùng phím mũi tên trái/phải hoặc A/D để di chuyển.",
      "Tránh va chạm với thiên thạch đang rơi xuống.",
      "Nhấn Space để chơi lại sau khi thua."
    ],
    colors: ["rgba(78, 242, 194, 0.28)", "rgba(89, 198, 255, 0.24)"],
    glow: "rgba(78, 242, 194, 0.24)",
    spotlight: true,
    challengeTarget: 90,
    reward: "Badge Pilot"
  },
  {
    id: "brick-storm",
    title: "Brick Storm",
    genre: "Arcade",
    difficulty: "Canh góc đánh",
    description: "Điều khiển thanh đỡ và phá sạch gạch trong màn hình.",
    controls: [
      "Di chuyển paddle bằng chuột hoặc phím mũi tên trái/phải.",
      "Làm bóng bật lại và đập vỡ toàn bộ gạch.",
      "Hết 3 mạng là thua."
    ],
    colors: ["rgba(255, 191, 102, 0.28)", "rgba(255, 122, 102, 0.22)"],
    glow: "rgba(255, 191, 102, 0.24)",
    spotlight: true,
    challengeTarget: 140,
    reward: "Badge Breaker"
  },
  {
    id: "snake-neon",
    title: "Snake Neon",
    genre: "Classic",
    difficulty: "Tăng tốc dần",
    description: "Phiên bản rắn săn mồi với phong cách neon trên nền tối.",
    controls: [
      "Dùng phím mũi tên hoặc W/A/S/D để đổi hướng.",
      "Ăn mồi để tăng điểm và tăng độ dài.",
      "Đụng vào thân mình hoặc tường là thua."
    ],
    colors: ["rgba(89, 198, 255, 0.24)", "rgba(78, 242, 194, 0.16)"],
    glow: "rgba(89, 198, 255, 0.24)",
    spotlight: true,
    challengeTarget: 80,
    reward: "Badge Snake"
  },
  {
    id: "memory-flip",
    title: "Memory Flip",
    genre: "Puzzle",
    difficulty: "Trí nhớ nhanh",
    description: "Lật thẻ tìm cặp giống nhau trong số lượt ít nhất.",
    controls: [
      "Bấm vào 2 thẻ để mở.",
      "Nếu giống nhau, cặp thẻ sẽ được giữ mở.",
      "Tìm hết tất cả cặp để chiến thắng."
    ],
    colors: ["rgba(255, 191, 102, 0.24)", "rgba(78, 242, 194, 0.18)"],
    glow: "rgba(255, 191, 102, 0.2)",
    spotlight: false,
    challengeTarget: 500,
    reward: "Badge Memory"
  },
  {
    id: "merge-2048",
    title: "2048 Rush",
    genre: "Puzzle",
    difficulty: "Chiến thuật",
    description: "Gộp các ô số và xem bạn có thể tạo ra 2048 hay cao hơn không.",
    controls: [
      "Dùng phím mũi tên hoặc nút điều hướng trên màn hình.",
      "Các ô cùng giá trị sẽ gộp lại thành ô lớn hơn.",
      "Hết nước đi hợp lệ là game over."
    ],
    colors: ["rgba(255, 122, 102, 0.24)", "rgba(255, 191, 102, 0.22)"],
    glow: "rgba(255, 122, 102, 0.2)",
    spotlight: true,
    challengeTarget: 600,
    reward: "Badge Merge"
  },
  {
    id: "tic-tac-arena",
    title: "Tic-Tac Arena",
    genre: "Strategy",
    difficulty: "Đấu với máy",
    description: "Cờ caro 3x3 với AI đơn giản nhưng vẫn rất khó chịu.",
    controls: [
      "Bạn đánh dấu X, máy đánh dấu O.",
      "Căn 3 ô liên tiếp để thắng.",
      "Nếu thua, bấm round mới để đánh lại ngay."
    ],
    colors: ["rgba(89, 198, 255, 0.22)", "rgba(255, 122, 102, 0.18)"],
    glow: "rgba(89, 198, 255, 0.18)",
    spotlight: false,
    challengeTarget: 200,
    reward: "Badge Grid"
  },
  {
    id: "reflex-arena",
    title: "Reflex Arena",
    genre: "Reflex",
    difficulty: "Tốc độ cao",
    description: "Bấm mục tiêu xuất hiện ngẫu nhiên trước khi hết giờ.",
    controls: [
      "Bấm vào mục tiêu sáng màu khi nó xuất hiện.",
      "Mỗi lần bấm trúng sẽ cộng điểm và đổi vị trí mới.",
      "Bạn có 25 giây để đạt điểm cao nhất."
    ],
    colors: ["rgba(78, 242, 194, 0.22)", "rgba(255, 191, 102, 0.22)"],
    glow: "rgba(78, 242, 194, 0.22)",
    spotlight: true,
    challengeTarget: 20,
    reward: "Badge Reflex"
  },
  {
    id: "word-sprint",
    title: "Word Sprint",
    genre: "Word",
    difficulty: "Đoán nhanh",
    description: "Sắp xếp lại chữ cái để tìm từ đúng trước khi hết giờ.",
    controls: [
      "Nhập đáp án đúng từ chữ cái bị đảo.",
      "Dùng gợi ý để suy luận nhanh hơn.",
      "Hết 6 vòng hoặc hết giờ sẽ kết thúc."
    ],
    colors: ["rgba(255, 191, 102, 0.2)", "rgba(89, 198, 255, 0.22)"],
    glow: "rgba(89, 198, 255, 0.2)",
    spotlight: false,
    challengeTarget: 450,
    reward: "Badge Word"
  },
  {
    id: "simon-pulse",
    title: "Simon Pulse",
    genre: "Memory",
    difficulty: "Nhớ chuỗi",
    description: "Ghi nhớ chuỗi màu ngày càng dài và lặp lại không sai một nhịp nào.",
    controls: [
      "Nhấn Bắt đầu để hệ thống phát chuỗi màu.",
      "Lặp lại đúng thứ tự các ô sáng lên.",
      "Sai một lần là phải bắt đầu lại từ đầu."
    ],
    colors: ["rgba(78, 242, 194, 0.22)", "rgba(255, 122, 102, 0.2)"],
    glow: "rgba(255, 122, 102, 0.18)",
    spotlight: false,
    challengeTarget: 500,
    reward: "Badge Sequence"
  },
  {
    id: "code-breaker",
    title: "Code Breaker",
    genre: "Logic",
    difficulty: "Suy luận số",
    description: "Đoán mã 4 chữ số khác nhau với gợi ý đúng vị trí và đúng số sai vị trí.",
    controls: [
      "Nhập 4 chữ số không trùng nhau.",
      "Mỗi lượt sẽ hiện số chữ số đúng vị trí và đúng số sai vị trí.",
      "Bạn có 8 lượt để giải mã thành công."
    ],
    colors: ["rgba(89, 198, 255, 0.22)", "rgba(255, 191, 102, 0.22)"],
    glow: "rgba(89, 198, 255, 0.2)",
    spotlight: true,
    challengeTarget: 360,
    reward: "Badge Cipher"
  },
  {
    id: "minefield-mini",
    title: "Minefield Mini",
    genre: "Skill",
    difficulty: "Đọc lưới",
    description: "Mở toàn bộ ô an toàn trên bàn 5x5 mà không chạm phải mìn ẩn.",
    controls: [
      "Chạm vào ô để mở.",
      "Số trên ô cho biết bao nhiêu mìn ở quanh đó.",
      "Mở hết ô an toàn để chiến thắng."
    ],
    colors: ["rgba(255, 191, 102, 0.22)", "rgba(255, 122, 102, 0.2)"],
    glow: "rgba(255, 191, 102, 0.18)",
    spotlight: false,
    challengeTarget: 300,
    reward: "Badge Mine"
  },
  {
    id: "typing-turbo",
    title: "Typing Turbo",
    genre: "Typing",
    difficulty: "Tốc độ tay",
    description: "Gõ đúng từ xuất hiện càng nhanh càng tốt trước khi đồng hồ về 0.",
    controls: [
      "Nhìn từ hiện tại và gõ lại chính xác.",
      "Mỗi từ đúng sẽ đổi sang từ tiếp theo và cộng điểm.",
      "Bạn có 30 giây để ghi điểm cao nhất."
    ],
    colors: ["rgba(78, 242, 194, 0.18)", "rgba(89, 198, 255, 0.22)"],
    glow: "rgba(78, 242, 194, 0.18)",
    spotlight: true,
    challengeTarget: 400,
    reward: "Badge Typing"
  }
];

const gameMounts = {
  "galaxy-dodge": mountGalaxyDodge,
  "brick-storm": mountBrickStorm,
  "snake-neon": mountSnakeNeon,
  "memory-flip": mountMemoryFlip,
  "merge-2048": mountMerge2048,
  "tic-tac-arena": mountTicTacArena,
  "reflex-arena": mountReflexArena,
  "word-sprint": mountWordSprint,
  "simon-pulse": mountSimonPulse,
  "code-breaker": mountCodeBreaker,
  "minefield-mini": mountMinefieldMini,
  "typing-turbo": mountTypingTurbo
};

const state = {
  activeGameId: gameCatalog[0].id,
  activeGenre: "all",
  query: "",
  favorites: loadArray(FAVORITES_KEY),
  recent: loadArray(RECENT_KEY),
  playCounts: loadObject(PLAY_COUNT_KEY),
  challengeHistory: loadObject(CHALLENGE_KEY),
  mountHandle: null,
  challenge: buildTodayChallenge()
};

const elements = {
  statTotalGames: document.getElementById("stat-total-games"),
  statTotalGenres: document.getElementById("stat-total-genres"),
  statFavorites: document.getElementById("stat-favorites"),
  statChallenge: document.getElementById("stat-challenge"),
  heroHighlightTitle: document.getElementById("hero-highlight-title"),
  heroHighlightText: document.getElementById("hero-highlight-text"),
  heroHighlightGenre: document.getElementById("hero-highlight-genre"),
  heroHighlightDifficulty: document.getElementById("hero-highlight-difficulty"),
  heroChallengeName: document.getElementById("hero-challenge-name"),
  heroFavoritesCopy: document.getElementById("hero-favorites-copy"),
  heroBestTotal: document.getElementById("hero-best-total"),
  challengeGame: document.getElementById("challenge-game"),
  challengeDescription: document.getElementById("challenge-description"),
  challengeTarget: document.getElementById("challenge-target"),
  challengeReward: document.getElementById("challenge-reward"),
  challengeStatus: document.getElementById("challenge-status"),
  challengeProgressFill: document.getElementById("challenge-progress-fill"),
  challengePlay: document.getElementById("challenge-play"),
  genreChips: document.getElementById("genre-chips"),
  searchGames: document.getElementById("search-games"),
  gameGrid: document.getElementById("game-grid"),
  emptyState: document.getElementById("empty-state"),
  activeTitle: document.getElementById("active-title"),
  activeDescription: document.getElementById("active-description"),
  activeGenre: document.getElementById("active-genre"),
  activeDifficulty: document.getElementById("active-difficulty"),
  currentScore: document.getElementById("current-score"),
  bestScore: document.getElementById("best-score"),
  controls: document.getElementById("active-controls"),
  gameStage: document.getElementById("game-stage"),
  resetGame: document.getElementById("reset-game"),
  favoriteToggle: document.getElementById("favorite-toggle"),
  quickPicks: document.getElementById("quick-picks"),
  favoriteList: document.getElementById("favorite-list"),
  recentList: document.getElementById("recent-list"),
  continueGrid: document.getElementById("continue-grid"),
  leaderboardList: document.getElementById("leaderboard-list"),
  achievementList: document.getElementById("achievement-list")
};

document.addEventListener("DOMContentLoaded", init);

function init() {
  renderGenreChips();
  bindGlobalEvents();
  refreshPortalPanels();
  selectGame(state.activeGameId, false, { countPlay: false });
}

function bindGlobalEvents() {
  elements.searchGames.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    renderGrid();
  });

  elements.resetGame.addEventListener("click", () => {
    mountActiveGame();
  });

  elements.favoriteToggle.addEventListener("click", () => {
    toggleFavorite(state.activeGameId);
  });

  elements.challengePlay.addEventListener("click", () => {
    selectGame(state.challenge.gameId, true);
  });

  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.querySelector(button.dataset.scroll);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function refreshPortalPanels() {
  renderDashboardStats();
  renderHeroHighlight();
  renderDailyChallenge();
  renderGrid();
  renderQuickPicks();
  renderRecent();
  renderFavoritesPanel();
  renderContinueStrip();
  renderLeaderboard();
  renderAchievements();
  renderPlayerFavoriteState();
}

function buildTodayChallenge() {
  const key = getLocalDateKey();
  const dayIndex = getDayOfYear() % gameCatalog.length;
  const game = gameCatalog[dayIndex];
  return {
    key,
    gameId: game.id,
    target: game.challengeTarget,
    reward: game.reward
  };
}

function getLocalDateKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start;
  return Math.floor(diff / 86400000);
}

function getGameById(gameId) {
  return gameCatalog.find((game) => game.id === gameId);
}

function getBestScore(gameId) {
  return readBestScores()[gameId] || 0;
}

function getPlayCount(gameId) {
  return state.playCounts[gameId] || 0;
}

function getTotalBestScore() {
  return Object.values(readBestScores()).reduce((total, value) => total + value, 0);
}

function isFavorite(gameId) {
  return state.favorites.includes(gameId);
}

function isChallengeComplete() {
  return Boolean(state.challengeHistory[state.challenge.key]);
}

function getChallengeProgress() {
  return Math.min(getBestScore(state.challenge.gameId), state.challenge.target);
}

function maybeCompleteChallenge(gameId, score) {
  if (gameId !== state.challenge.gameId || isChallengeComplete() || score < state.challenge.target) {
    return;
  }

  state.challengeHistory[state.challenge.key] = true;
  safeStorageSet(CHALLENGE_KEY, JSON.stringify(state.challengeHistory));
  renderDailyChallenge();
  renderDashboardStats();
  renderAchievements();
}

function renderDashboardStats() {
  elements.statTotalGames.textContent = String(gameCatalog.length);
  elements.statTotalGenres.textContent = String(new Set(gameCatalog.map((game) => game.genre)).size);
  elements.statFavorites.textContent = String(state.favorites.length);
  elements.statChallenge.textContent = isChallengeComplete() ? "1" : "0";
  elements.heroFavoritesCopy.textContent = `${state.favorites.length} game đã ghim`;
  elements.heroBestTotal.textContent = `${getTotalBestScore()} điểm tổng`;
  elements.heroChallengeName.textContent = getGameById(state.challenge.gameId).title;
}

function renderHeroHighlight() {
  const spotlightGames = gameCatalog.filter((game) => game.spotlight);
  const featured = [...spotlightGames].sort((left, right) => getPlayCount(right.id) - getPlayCount(left.id))[0] || gameCatalog[0];
  elements.heroHighlightTitle.textContent = featured.title;
  elements.heroHighlightText.textContent = featured.description;
  elements.heroHighlightGenre.textContent = featured.genre;
  elements.heroHighlightDifficulty.textContent = featured.difficulty;
}

function renderDailyChallenge() {
  const game = getGameById(state.challenge.gameId);
  const progress = getChallengeProgress();
  const percent = Math.min(100, Math.round((progress / state.challenge.target) * 100));

  elements.challengeGame.textContent = game.title;
  elements.challengeDescription.textContent = `${game.description} Hoàn thành mục tiêu ${state.challenge.target} điểm để nhận ${state.challenge.reward}.`;
  elements.challengeTarget.textContent = `Target ${state.challenge.target}`;
  elements.challengeReward.textContent = state.challenge.reward;
  elements.challengeProgressFill.style.width = `${percent}%`;

  if (isChallengeComplete()) {
    elements.challengeStatus.textContent = `Đã hoàn thành challenge ngày ${state.challenge.key}. Bạn có thể tiếp tục phá kỷ lục.`;
    elements.challengeStatus.className = "challenge-status status-positive";
  } else {
    elements.challengeStatus.textContent = `Tiến độ hiện tại: ${progress}/${state.challenge.target} điểm.`;
    elements.challengeStatus.className = "challenge-status status-neutral";
  }
}
function renderGenreChips() {
  const genres = ["all", ...new Set(gameCatalog.map((game) => game.genre))];
  elements.genreChips.innerHTML = genres
    .map((genre) => {
      const label = genre === "all" ? "Tất cả" : genre;
      const isActive = genre === state.activeGenre ? "is-active" : "";
      return `<button type="button" class="chip ${isActive}" data-genre="${genre}">${label}</button>`;
    })
    .join("");

  elements.genreChips.querySelectorAll("[data-genre]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeGenre = button.dataset.genre;
      renderGenreChips();
      renderGrid();
    });
  });
}

function renderGrid() {
  const visibleGames = gameCatalog.filter((game) => {
    const matchGenre = state.activeGenre === "all" || game.genre === state.activeGenre;
    const haystack = `${game.title} ${game.genre} ${game.difficulty} ${game.description}`.toLowerCase();
    const matchQuery = !state.query || haystack.includes(state.query);
    return matchGenre && matchQuery;
  });

  elements.emptyState.hidden = visibleGames.length > 0;
  elements.gameGrid.innerHTML = visibleGames
    .map((game) => {
      const isActive = game.id === state.activeGameId ? "is-active" : "";
      const favoriteClass = isFavorite(game.id) ? "is-active" : "";
      const favoriteLabel = isFavorite(game.id) ? "Bỏ yêu thích" : "Yêu thích";
      const dailyTag = game.id === state.challenge.gameId ? '<span class="daily-tag">Challenge</span>' : "";

      return `
        <article class="game-card ${isActive}" style="--card-start:${game.colors[0]}; --card-end:${game.colors[1]}; --card-glow:${game.glow};">
          <div class="game-card__top">
            <div class="game-card__tags">${dailyTag}</div>
            <button type="button" class="favorite-icon ${favoriteClass}" data-toggle-favorite="${game.id}" aria-label="${favoriteLabel}">&#9829;</button>
          </div>
          <div class="game-card__cover"></div>
          <div class="game-card__head">
            <div>
              <span class="game-pill">${game.genre}</span>
              <h3>${game.title}</h3>
            </div>
            <span class="difficulty-pill">${game.difficulty}</span>
          </div>
          <p class="game-card__desc">${game.description}</p>
          <div class="game-card__metrics">
            <span>Play ${getPlayCount(game.id)} lần</span>
            <span>Best ${getBestScore(game.id)}</span>
          </div>
          <div class="game-card__actions">
            <button type="button" class="mini-button mini-button--primary" data-play="${game.id}">Chơi ngay</button>
            <button type="button" class="mini-button" data-open="${game.id}">Chi tiết</button>
          </div>
        </article>
      `;
    })
    .join("");

  elements.gameGrid.querySelectorAll("[data-play], [data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      selectGame(button.dataset.play || button.dataset.open, true);
    });
  });

  elements.gameGrid.querySelectorAll("[data-toggle-favorite]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(button.dataset.toggleFavorite);
    });
  });
}

function renderQuickPicks() {
  const picks = [...gameCatalog]
    .sort((left, right) => (Number(right.spotlight) - Number(left.spotlight)) || (getPlayCount(right.id) - getPlayCount(left.id)))
    .slice(0, 4);

  elements.quickPicks.innerHTML = picks
    .map((game) => {
      return `
        <button type="button" class="list-button" data-quick-pick="${game.id}">
          <small>${game.genre}</small>
          <strong>${game.title}</strong>
        </button>
      `;
    })
    .join("");

  elements.quickPicks.querySelectorAll("[data-quick-pick]").forEach((button) => {
    button.addEventListener("click", () => {
      selectGame(button.dataset.quickPick, true);
    });
  });
}

function renderRecent() {
  if (state.recent.length === 0) {
    elements.recentList.innerHTML = '<p class="favorite-empty">Chưa có game nào được mở trong phiên này.</p>';
    return;
  }

  elements.recentList.innerHTML = state.recent
    .map((id) => {
      const game = getGameById(id);
      if (!game) {
        return "";
      }

      return `
        <button type="button" class="recent-button" data-recent="${game.id}">
          <small>${game.difficulty}</small>
          <strong>${game.title}</strong>
        </button>
      `;
    })
    .join("");

  elements.recentList.querySelectorAll("[data-recent]").forEach((button) => {
    button.addEventListener("click", () => {
      selectGame(button.dataset.recent, true);
    });
  });
}

function renderFavoritesPanel() {
  if (state.favorites.length === 0) {
    elements.favoriteList.innerHTML = '<p class="favorite-empty">Bạn chưa ghim game nào vào favorites.</p>';
    return;
  }

  elements.favoriteList.innerHTML = state.favorites
    .map((id) => {
      const game = getGameById(id);
      if (!game) {
        return "";
      }
      return `
        <button type="button" class="recent-button" data-favorite-item="${game.id}">
          <small>${game.genre}</small>
          <strong>${game.title}</strong>
        </button>
      `;
    })
    .join("");

  elements.favoriteList.querySelectorAll("[data-favorite-item]").forEach((button) => {
    button.addEventListener("click", () => {
      selectGame(button.dataset.favoriteItem, true);
    });
  });
}

function renderContinueStrip() {
  const byPlayCount = [...gameCatalog]
    .filter((game) => getPlayCount(game.id) > 0)
    .sort((left, right) => getPlayCount(right.id) - getPlayCount(left.id))
    .slice(0, 4);
  const fallback = gameCatalog.filter((game) => game.spotlight).slice(0, 4);
  const list = byPlayCount.length > 0 ? byPlayCount : fallback;

  elements.continueGrid.innerHTML = list
    .map((game) => {
      return `
        <button type="button" class="continue-button" data-continue="${game.id}">
          <small>${getPlayCount(game.id)} lần mở</small>
          <strong>${game.title}</strong>
        </button>
      `;
    })
    .join("");

  elements.continueGrid.querySelectorAll("[data-continue]").forEach((button) => {
    button.addEventListener("click", () => {
      selectGame(button.dataset.continue, true);
    });
  });
}

function renderLeaderboard() {
  const entries = Object.entries(readBestScores())
    .filter(([, score]) => score > 0)
    .map(([id, score]) => ({ game: getGameById(id), score }))
    .filter((item) => item.game)
    .sort((left, right) => right.score - left.score)
    .slice(0, 6);

  if (entries.length === 0) {
    elements.leaderboardList.innerHTML = '<p class="leaderboard-empty">Chưa có điểm nào được lưu. Chơi vài game để tạo bảng xếp hạng local.</p>';
    return;
  }

  elements.leaderboardList.innerHTML = entries
    .map((entry, index) => {
      return `
        <div class="rank-row">
          <span class="rank-badge">#${index + 1}</span>
          <div>
            <strong>${entry.game.title}</strong>
            <small>${entry.game.genre} • ${getPlayCount(entry.game.id)} lần chơi</small>
          </div>
          <span class="rank-score">${entry.score}</span>
        </div>
      `;
    })
    .join("");
}

function renderAchievements() {
  const bestScores = readBestScores();
  const distinctPlayed = Object.values(state.playCounts).filter((count) => count > 0).length;
  const totalPlays = Object.values(state.playCounts).reduce((total, count) => total + count, 0);
  const totalBest = Object.values(bestScores).reduce((total, score) => total + score, 0);
  const playedGenres = new Set(
    Object.keys(state.playCounts)
      .filter((id) => state.playCounts[id] > 0)
      .map((id) => getGameById(id))
      .filter(Boolean)
      .map((game) => game.genre)
  ).size;

  const achievements = [
    {
      title: "Favorite Curator",
      description: `${state.favorites.length}/3 game đã ghim vào favorites.`,
      unlocked: state.favorites.length >= 3
    },
    {
      title: "Explorer",
      description: `${distinctPlayed}/5 game đã được mở ít nhất một lần.`,
      unlocked: distinctPlayed >= 5
    },
    {
      title: "Score Hunter",
      description: `${totalBest}/1000 tổng điểm best trên toàn portal.`,
      unlocked: totalBest >= 1000
    },
    {
      title: "Daily Challenger",
      description: isChallengeComplete() ? "Challenge hôm nay đã hoàn thành." : "Hoàn thành challenge ngày để mở khóa.",
      unlocked: isChallengeComplete()
    },
    {
      title: "Variety Master",
      description: `${playedGenres}/4 thể loại đã được thử.`,
      unlocked: playedGenres >= 4
    },
    {
      title: "Portal Tester",
      description: `${totalPlays}/10 lượt mở game trên máy này.`,
      unlocked: totalPlays >= 10
    }
  ];

  elements.achievementList.innerHTML = achievements
    .map((item) => {
      const unlockedClass = item.unlocked ? "is-unlocked" : "";
      const statusCopy = item.unlocked ? "Đã mở khóa" : "Chưa mở";
      return `
        <article class="achievement-card ${unlockedClass}">
          <span class="rank-badge--soft">${statusCopy}</span>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
        </article>
      `;
    })
    .join("");
}

function selectGame(gameId, shouldScroll = false, options = { countPlay: true }) {
  const nextGame = getGameById(gameId);
  if (!nextGame) {
    return;
  }

  state.activeGameId = nextGame.id;

  if (options.countPlay !== false) {
    incrementPlayCount(gameId);
    rememberGame(gameId);
  }

  elements.activeTitle.textContent = nextGame.title;
  elements.activeDescription.textContent = nextGame.description;
  elements.activeGenre.textContent = nextGame.genre;
  elements.activeDifficulty.textContent = nextGame.difficulty;
  elements.controls.innerHTML = nextGame.controls.map((item) => `<li>${item}</li>`).join("");

  renderGrid();
  renderQuickPicks();
  renderRecent();
  renderFavoritesPanel();
  renderContinueStrip();
  renderLeaderboard();
  renderAchievements();
  renderDashboardStats();
  renderHeroHighlight();
  renderDailyChallenge();
  renderPlayerFavoriteState();
  mountActiveGame();

  if (shouldScroll) {
    document.getElementById("player").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function toggleFavorite(gameId) {
  if (isFavorite(gameId)) {
    state.favorites = state.favorites.filter((id) => id !== gameId);
  } else {
    state.favorites = [gameId, ...state.favorites.filter((id) => id !== gameId)].slice(0, 8);
  }

  safeStorageSet(FAVORITES_KEY, JSON.stringify(state.favorites));
  renderGrid();
  renderFavoritesPanel();
  renderDashboardStats();
  renderAchievements();
  renderPlayerFavoriteState();
}

function renderPlayerFavoriteState() {
  const activeGame = getGameById(state.activeGameId);
  if (!activeGame) {
    return;
  }

  const active = isFavorite(activeGame.id);
  elements.favoriteToggle.textContent = active ? "Bỏ yêu thích" : "Thêm yêu thích";
  elements.favoriteToggle.classList.toggle("is-active", active);
}

function rememberGame(gameId) {
  state.recent = [gameId, ...state.recent.filter((id) => id !== gameId)].slice(0, 5);
  safeStorageSet(RECENT_KEY, JSON.stringify(state.recent));
}

function incrementPlayCount(gameId) {
  state.playCounts[gameId] = (state.playCounts[gameId] || 0) + 1;
  safeStorageSet(PLAY_COUNT_KEY, JSON.stringify(state.playCounts));
}

function mountActiveGame() {
  const activeGame = getGameById(state.activeGameId);
  if (!activeGame) {
    return;
  }

  if (state.mountHandle && typeof state.mountHandle.cleanup === "function") {
    state.mountHandle.cleanup();
  }

  updateScoreLabel(0);
  updateBestLabel(getBestScore(activeGame.id));

  const api = {
    root: elements.gameStage,
    game: activeGame,
    setScore(nextScore) {
      const score = Number.isFinite(nextScore) ? Math.max(0, Math.floor(nextScore)) : 0;
      updateScoreLabel(score);
      const bestUpdated = maybeSaveBest(activeGame.id, score);
      maybeCompleteChallenge(activeGame.id, score);
      if (bestUpdated) {
        renderLeaderboard();
        renderAchievements();
        renderDashboardStats();
        if (activeGame.id === state.challenge.gameId) {
          renderDailyChallenge();
        }
      }
    }
  };

  state.mountHandle = gameMounts[activeGame.id](api) || null;
}

function updateScoreLabel(score) {
  elements.currentScore.textContent = String(score);
}

function updateBestLabel(score) {
  elements.bestScore.textContent = String(score);
}

function maybeSaveBest(gameId, score) {
  const bestScores = readBestScores();
  const previousBest = bestScores[gameId] || 0;
  if (score > previousBest) {
    bestScores[gameId] = score;
    safeStorageSet(BEST_SCORE_KEY, JSON.stringify(bestScores));
    updateBestLabel(score);
    return true;
  }
  updateBestLabel(previousBest);
  return false;
}

function readBestScores() {
  return loadObject(BEST_SCORE_KEY);
}
function loadArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
  } catch (error) {
    return [];
  }
}

function loadObject(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "{}");
    return value && typeof value === "object" ? value : {};
  } catch (error) {
    return {};
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Ignore storage write errors in restricted contexts.
  }
}

function shuffle(list) {
  const clone = [...list];
  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }
  return clone;
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createGameShell(root, options) {
  root.innerHTML = `
    <section class="game-shell">
      <div class="game-shell__head">
        <div>
          <span class="game-shell__label">${options.label || "live game"}</span>
          <h3>${options.title}</h3>
        </div>
        <p class="game-shell__hint">${options.hint || ""}</p>
      </div>
      <div class="game-shell__body"></div>
      <p class="game-shell__status status-neutral" data-stage-status>${options.status || ""}</p>
    </section>
  `;

  return {
    body: root.querySelector(".game-shell__body"),
    status: root.querySelector("[data-stage-status]")
  };
}

function mountGalaxyDodge(api) {
  const shell = createGameShell(api.root, {
    label: "action lane",
    title: "Galaxy Dodge",
    hint: "Sống sót càng lâu điểm càng cao.",
    status: "Mũi tên trái/phải hoặc A/D để di chuyển."
  });

  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas";
  canvas.width = 720;
  canvas.height = 420;
  shell.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  const keys = new Set();
  let rafId = 0;
  let score = 0;
  let gameOver = false;
  let spawnTick = 0;

  const ship = { x: 360, y: 374, width: 52, height: 18, speed: 6.4 };
  const meteors = [];
  const stars = Array.from({ length: 42 }, () => ({
    x: randomBetween(0, canvas.width),
    y: randomBetween(0, canvas.height),
    speed: randomBetween(0.5, 1.8)
  }));

  function reset() {
    ship.x = 360;
    meteors.length = 0;
    score = 0;
    spawnTick = 0;
    gameOver = false;
    api.setScore(0);
    shell.status.textContent = "Mũi tên trái/phải hoặc A/D để di chuyển.";
    shell.status.className = "game-shell__status status-neutral";
  }

  function drawShip() {
    context.save();
    context.translate(ship.x, ship.y);
    context.fillStyle = "#59c6ff";
    context.beginPath();
    context.moveTo(0, -18);
    context.lineTo(24, 18);
    context.lineTo(-24, 18);
    context.closePath();
    context.fill();
    context.fillStyle = "#4ef2c2";
    context.fillRect(-8, 10, 16, 10);
    context.restore();
  }

  function createMeteor() {
    const radius = randomBetween(14, 28);
    meteors.push({
      x: randomBetween(radius, canvas.width - radius),
      y: -40,
      radius,
      speed: randomBetween(2.8, 5.6) + score * 0.02
    });
  }

  function collides(meteor) {
    const nearestX = Math.max(ship.x - ship.width / 2, Math.min(meteor.x, ship.x + ship.width / 2));
    const nearestY = Math.max(ship.y - ship.height / 2, Math.min(meteor.y, ship.y + ship.height / 2));
    const deltaX = meteor.x - nearestX;
    const deltaY = meteor.y - nearestY;
    return deltaX * deltaX + deltaY * deltaY < meteor.radius * meteor.radius;
  }

  function gameLoop() {
    context.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#08101b");
    gradient.addColorStop(1, "#04101d");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      star.y += star.speed;
      if (star.y > canvas.height) {
        star.y = -4;
        star.x = randomBetween(0, canvas.width);
      }
      context.fillStyle = "rgba(255,255,255,0.8)";
      context.fillRect(star.x, star.y, 2, 2);
    });

    if (!gameOver) {
      if (keys.has("ArrowLeft") || keys.has("a") || keys.has("A")) {
        ship.x -= ship.speed;
      }
      if (keys.has("ArrowRight") || keys.has("d") || keys.has("D")) {
        ship.x += ship.speed;
      }
      ship.x = Math.max(28, Math.min(canvas.width - 28, ship.x));

      spawnTick += 1;
      if (spawnTick >= Math.max(10, 22 - Math.floor(score / 30))) {
        createMeteor();
        spawnTick = 0;
      }

      for (let index = meteors.length - 1; index >= 0; index -= 1) {
        const meteor = meteors[index];
        meteor.y += meteor.speed;

        context.fillStyle = "#ff7a66";
        context.beginPath();
        context.arc(meteor.x, meteor.y, meteor.radius, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = "rgba(255, 191, 102, 0.65)";
        context.lineWidth = 3;
        context.stroke();

        if (collides(meteor)) {
          gameOver = true;
          shell.status.textContent = "Tàu va chạm với thiên thạch. Nhấn Space để chơi lại.";
          shell.status.className = "game-shell__status status-negative";
        }

        if (meteor.y - meteor.radius > canvas.height + 12) {
          meteors.splice(index, 1);
        }
      }

      score += 1;
      api.setScore(Math.floor(score / 5));
    } else {
      context.fillStyle = "rgba(0, 0, 0, 0.55)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#f2f5fb";
      context.font = '700 34px "Chakra Petch"';
      context.textAlign = "center";
      context.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 12);
      context.font = '500 18px "Sora"';
      context.fillText("Nhấn Space để chơi lại", canvas.width / 2, canvas.height / 2 + 24);
    }

    drawShip();
    rafId = window.requestAnimationFrame(gameLoop);
  }

  function onKeyDown(event) {
    if (event.code === "Space" && gameOver) {
      event.preventDefault();
      reset();
      return;
    }
    keys.add(event.key);
  }

  function onKeyUp(event) {
    keys.delete(event.key);
  }

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  reset();
  gameLoop();

  return {
    cleanup() {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    }
  };
}

function mountBrickStorm(api) {
  const shell = createGameShell(api.root, {
    label: "arcade smash",
    title: "Brick Storm",
    hint: "Phá hết gạch để clear màn.",
    status: "Điều khiển paddle bằng chuột hoặc mũi tên trái/phải."
  });

  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas";
  canvas.width = 720;
  canvas.height = 420;
  shell.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  const keys = new Set();
  const rows = 5;
  const cols = 8;
  const bricks = [];
  const paddle = { x: 310, y: 388, width: 110, height: 14, speed: 7 };
  const ball = { x: 360, y: 280, radius: 9, dx: 4.2, dy: -4.2 };
  let lives = 3;
  let score = 0;
  let rafId = 0;
  let finished = false;

  function resetBricks() {
    bricks.length = 0;
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        bricks.push({ x: 54 + col * 76, y: 68 + row * 30, width: 62, height: 16, alive: true });
      }
    }
  }

  function resetBall() {
    ball.x = 360;
    ball.y = 280;
    ball.dx = Math.random() > 0.5 ? 4.2 : -4.2;
    ball.dy = -4.2;
  }

  function fullReset() {
    lives = 3;
    score = 0;
    finished = false;
    paddle.x = 310;
    resetBricks();
    resetBall();
    api.setScore(0);
    shell.status.textContent = "Điều khiển paddle bằng chuột hoặc mũi tên trái/phải.";
    shell.status.className = "game-shell__status status-neutral";
  }

  function onMove(event) {
    const rect = canvas.getBoundingClientRect();
    const position = ((event.clientX - rect.left) / rect.width) * canvas.width;
    paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, position - paddle.width / 2));
  }

  function onKeyDown(event) {
    if (event.code === "Space" && finished) {
      fullReset();
    }
    keys.add(event.key);
  }

  function onKeyUp(event) {
    keys.delete(event.key);
  }

  function drawRoundedRect(x, y, width, height, radius, fillStyle) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.lineTo(x + width - radius, y);
    context.quadraticCurveTo(x + width, y, x + width, y + radius);
    context.lineTo(x + width, y + height - radius);
    context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    context.lineTo(x + radius, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - radius);
    context.lineTo(x, y + radius);
    context.quadraticCurveTo(x, y, x + radius, y);
    context.closePath();
    context.fillStyle = fillStyle;
    context.fill();
  }

  function loop() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#091220";
    context.fillRect(0, 0, canvas.width, canvas.height);

    if (keys.has("ArrowLeft")) {
      paddle.x -= paddle.speed;
    }
    if (keys.has("ArrowRight")) {
      paddle.x += paddle.speed;
    }
    paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, paddle.x));

    if (!finished) {
      ball.x += ball.dx;
      ball.y += ball.dy;

      if (ball.x <= ball.radius || ball.x >= canvas.width - ball.radius) {
        ball.dx *= -1;
      }
      if (ball.y <= ball.radius) {
        ball.dy *= -1;
      }

      if (ball.y + ball.radius >= paddle.y && ball.x >= paddle.x && ball.x <= paddle.x + paddle.width && ball.dy > 0) {
        const hitPoint = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
        ball.dx = hitPoint * 5.6;
        ball.dy = -Math.abs(ball.dy);
      }

      for (const brick of bricks) {
        if (brick.alive && ball.x >= brick.x && ball.x <= brick.x + brick.width && ball.y - ball.radius <= brick.y + brick.height && ball.y + ball.radius >= brick.y) {
          brick.alive = false;
          ball.dy *= -1;
          score += 10;
          api.setScore(score);
          break;
        }
      }

      if (ball.y - ball.radius > canvas.height) {
        lives -= 1;
        if (lives <= 0) {
          finished = true;
          shell.status.textContent = "Hết mạng. Nhấn Space để chơi lại.";
          shell.status.className = "game-shell__status status-negative";
        } else {
          resetBall();
        }
      }

      if (bricks.filter((brick) => brick.alive).length === 0) {
        finished = true;
        shell.status.textContent = "Bạn đã clear màn. Nhấn Space để bắt đầu lại.";
        shell.status.className = "game-shell__status status-positive";
      }
    }

    bricks.forEach((brick, index) => {
      if (!brick.alive) {
        return;
      }
      const palette = ["#4ef2c2", "#59c6ff", "#ffbf66", "#ff7a66", "#9cd4ff"];
      drawRoundedRect(brick.x, brick.y, brick.width, brick.height, 8, palette[index % palette.length]);
    });

    drawRoundedRect(paddle.x, paddle.y, paddle.width, paddle.height, 8, "#f2f5fb");
    context.beginPath();
    context.fillStyle = "#ffbf66";
    context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#9fb0ca";
    context.font = '500 16px "Sora"';
    context.textAlign = "left";
    context.fillText(`Mạng: ${lives}`, 18, 28);

    if (finished) {
      context.fillStyle = "rgba(0, 0, 0, 0.46)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#f2f5fb";
      context.font = '700 30px "Chakra Petch"';
      context.textAlign = "center";
      context.fillText("Brick Storm", canvas.width / 2, canvas.height / 2 - 14);
      context.font = '500 18px "Sora"';
      context.fillText("Nhấn Space để chơi lại", canvas.width / 2, canvas.height / 2 + 20);
    }

    rafId = window.requestAnimationFrame(loop);
  }

  canvas.addEventListener("mousemove", onMove);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  fullReset();
  loop();

  return {
    cleanup() {
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    }
  };
}
function mountSnakeNeon(api) {
  const shell = createGameShell(api.root, {
    label: "classic mode",
    title: "Snake Neon",
    hint: "Rắn càng dài tốc độ càng gây căng.",
    status: "Dùng mũi tên hoặc W/A/S/D để di chuyển."
  });

  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas";
  canvas.width = 720;
  canvas.height = 420;
  shell.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  const size = 30;
  const cols = 24;
  const rows = 14;
  let direction = "right";
  let pendingDirection = "right";
  let snake = [];
  let food = { x: 0, y: 0 };
  let timerId = 0;
  let score = 0;
  let gameOver = false;

  function placeFood() {
    let placed = false;
    while (!placed) {
      const next = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
      placed = !snake.some((segment) => segment.x === next.x && segment.y === next.y);
      if (placed) {
        food = next;
      }
    }
  }

  function draw() {
    context.fillStyle = "#08101b";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "rgba(255,255,255,0.05)";

    for (let x = 0; x <= cols; x += 1) {
      context.beginPath();
      context.moveTo(x * size, 0);
      context.lineTo(x * size, canvas.height);
      context.stroke();
    }

    for (let y = 0; y <= rows; y += 1) {
      context.beginPath();
      context.moveTo(0, y * size);
      context.lineTo(canvas.width, y * size);
      context.stroke();
    }

    snake.forEach((segment, index) => {
      context.fillStyle = index === 0 ? "#4ef2c2" : "#59c6ff";
      context.fillRect(segment.x * size + 3, segment.y * size + 3, size - 6, size - 6);
    });

    context.fillStyle = "#ff7a66";
    context.fillRect(food.x * size + 4, food.y * size + 4, size - 8, size - 8);

    if (gameOver) {
      context.fillStyle = "rgba(0, 0, 0, 0.55)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#f2f5fb";
      context.font = '700 30px "Chakra Petch"';
      context.textAlign = "center";
      context.fillText("Snake crashed", canvas.width / 2, canvas.height / 2 - 12);
      context.font = '500 18px "Sora"';
      context.fillText("Nhấn Space để chơi lại", canvas.width / 2, canvas.height / 2 + 22);
    }
  }

  function reset() {
    direction = "right";
    pendingDirection = "right";
    snake = [{ x: 5, y: 6 }, { x: 4, y: 6 }, { x: 3, y: 6 }];
    score = 0;
    gameOver = false;
    api.setScore(0);
    shell.status.textContent = "Dùng mũi tên hoặc W/A/S/D để di chuyển.";
    shell.status.className = "game-shell__status status-neutral";
    placeFood();
    draw();
  }

  function nextTick() {
    if (gameOver) {
      draw();
      return;
    }

    direction = pendingDirection;
    const head = { ...snake[0] };
    if (direction === "right") {
      head.x += 1;
    } else if (direction === "left") {
      head.x -= 1;
    } else if (direction === "up") {
      head.y -= 1;
    } else {
      head.y += 1;
    }

    const hitWall = head.x < 0 || head.y < 0 || head.x >= cols || head.y >= rows;
    const hitSelf = snake.some((segment) => segment.x === head.x && segment.y === head.y);
    if (hitWall || hitSelf) {
      gameOver = true;
      shell.status.textContent = "Rắn đã va chạm. Nhấn Space để chơi lại.";
      shell.status.className = "game-shell__status status-negative";
      draw();
      return;
    }

    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      api.setScore(score);
      placeFood();
    } else {
      snake.pop();
    }

    draw();
  }

  function onKeyDown(event) {
    const nextByKey = {
      ArrowUp: "up", w: "up", W: "up",
      ArrowDown: "down", s: "down", S: "down",
      ArrowLeft: "left", a: "left", A: "left",
      ArrowRight: "right", d: "right", D: "right"
    };

    if (event.code === "Space" && gameOver) {
      reset();
      return;
    }

    const nextDirection = nextByKey[event.key];
    if (!nextDirection) {
      return;
    }

    const opposites = { up: "down", down: "up", left: "right", right: "left" };
    if (opposites[direction] !== nextDirection) {
      pendingDirection = nextDirection;
    }
  }

  window.addEventListener("keydown", onKeyDown);
  reset();
  timerId = window.setInterval(nextTick, 110);

  return {
    cleanup() {
      window.clearInterval(timerId);
      window.removeEventListener("keydown", onKeyDown);
    }
  };
}

function mountMemoryFlip(api) {
  const shell = createGameShell(api.root, {
    label: "puzzle deck",
    title: "Memory Flip",
    hint: "Tìm 8 cặp thẻ trùng nhau.",
    status: "Lật hai thẻ mỗi lượt và ghi nhớ vị trí."
  });

  const symbols = shuffle(["JS", "AI", "GO", "XP", "BOT", "LAB", "PVP", "RUN", "JS", "AI", "GO", "XP", "BOT", "LAB", "PVP", "RUN"]);
  let opened = [];
  let locked = false;
  let matched = 0;

  const board = document.createElement("div");
  board.className = "memory-board";
  board.innerHTML = symbols.map((symbol, index) => `
    <button type="button" class="memory-card" data-index="${index}" data-symbol="${symbol}">
      <span>${symbol}</span>
    </button>
  `).join("");

  shell.body.appendChild(board);
  api.setScore(0);

  function closeOpened() {
    opened.forEach((button) => button.classList.remove("is-open"));
    opened = [];
  }

  function onCardClick(event) {
    const button = event.target.closest("[data-index]");
    if (!button || locked || opened.includes(button) || button.classList.contains("is-match")) {
      return;
    }

    button.classList.add("is-open");
    opened.push(button);

    if (opened.length < 2) {
      return;
    }

    locked = true;
    const [first, second] = opened;
    const isMatch = first.dataset.symbol === second.dataset.symbol;

    if (isMatch) {
      first.classList.add("is-match");
      second.classList.add("is-match");
      matched += 1;
      api.setScore(matched * 100);
      shell.status.textContent = `Đã tìm thấy ${matched}/8 cặp.`;
      shell.status.className = "game-shell__status status-positive";
      opened = [];
      locked = false;
      if (matched === 8) {
        shell.status.textContent = "Clear bản đồ trí nhớ. Bấm Khởi động lại game để chơi tiếp.";
      }
      return;
    }

    shell.status.textContent = "Sai cặp rồi. Thử nhớ lại vị trí và tiếp tục.";
    shell.status.className = "game-shell__status status-negative";
    window.setTimeout(() => {
      closeOpened();
      locked = false;
      shell.status.textContent = "Lật hai thẻ mỗi lượt và ghi nhớ vị trí.";
      shell.status.className = "game-shell__status status-neutral";
    }, 700);
  }

  board.addEventListener("click", onCardClick);
  return { cleanup() { board.removeEventListener("click", onCardClick); } };
}

function mountMerge2048(api) {
  const shell = createGameShell(api.root, {
    label: "puzzle merge",
    title: "2048 Rush",
    hint: "Dùng mũi tên để hợp nhất các ô số.",
    status: "Kết hợp các ô cùng giá trị để tạo số lớn hơn."
  });

  let score = 0;
  let board = createEmptyBoard();

  const wrapper = document.createElement("div");
  wrapper.className = "merge-shell";
  wrapper.innerHTML = `
    <div class="merge-header">
      <div class="merge-scorecard"><span>Current merge score</span><strong data-merge-score>0</strong></div>
      <div class="merge-scorecard"><span>Mục tiêu</span><strong>2048+</strong></div>
    </div>
    <div class="merge-grid" data-merge-grid></div>
    <div class="merge-controls">
      <button type="button" class="control-button" data-move="up">Up</button>
      <button type="button" class="control-button" data-move="left">Left</button>
      <button type="button" class="control-button" data-move="right">Right</button>
      <button type="button" class="control-button control-button--wide" data-move="down">Down</button>
    </div>
  `;

  shell.body.appendChild(wrapper);
  const scoreLabel = wrapper.querySelector("[data-merge-score]");
  const grid = wrapper.querySelector("[data-merge-grid]");

  function createEmptyBoard() {
    return Array.from({ length: 4 }, () => Array(4).fill(0));
  }

  function spawnTile() {
    const emptyCells = [];
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        if (board[row][col] === 0) {
          emptyCells.push({ row, col });
        }
      }
    }
    if (emptyCells.length === 0) {
      return;
    }
    const target = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    board[target.row][target.col] = Math.random() > 0.85 ? 4 : 2;
  }

  function getTileColor(value) {
    const palette = {
      0: "rgba(255,255,255,0.05)", 2: "#d7f8ef", 4: "#c3efff", 8: "#ffd6a0", 16: "#ffbe85",
      32: "#ffa889", 64: "#ff8e78", 128: "#bfeaff", 256: "#8fdcff", 512: "#5ed0ff",
      1024: "#7cf2d8", 2048: "#4ef2c2"
    };
    return palette[value] || "#f2f5fb";
  }

  function renderBoard() {
    grid.innerHTML = board.flat().map((value) => {
      const emptyClass = value === 0 ? "is-empty" : "";
      const text = value === 0 ? "" : value;
      return `<div class="merge-cell ${emptyClass}" style="background:${getTileColor(value)}">${text}</div>`;
    }).join("");
    scoreLabel.textContent = String(score);
    api.setScore(score);
  }

  function compress(line) {
    const filtered = line.filter((value) => value !== 0);
    while (filtered.length < 4) {
      filtered.push(0);
    }
    return filtered;
  }

  function merge(line) {
    const compressed = compress(line);
    for (let index = 0; index < 3; index += 1) {
      if (compressed[index] !== 0 && compressed[index] === compressed[index + 1]) {
        compressed[index] *= 2;
        score += compressed[index];
        compressed[index + 1] = 0;
      }
    }
    return compress(compressed);
  }

  function rotateRight(source) {
    return source[0].map((_, columnIndex) => source.map((row) => row[columnIndex]).reverse());
  }

  function boardsEqual(first, second) {
    return JSON.stringify(first) === JSON.stringify(second);
  }

  function canMove() {
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const value = board[row][col];
        if (value === 0) {
          return true;
        }
        if (row < 3 && board[row + 1][col] === value) {
          return true;
        }
        if (col < 3 && board[row][col + 1] === value) {
          return true;
        }
      }
    }
    return false;
  }

  function move(direction) {
    const previous = board.map((row) => [...row]);
    if (direction === "left") {
      board = board.map((row) => merge(row));
    } else if (direction === "right") {
      board = board.map((row) => merge([...row].reverse()).reverse());
    } else if (direction === "up") {
      board = rotateRight(board);
      board = board.map((row) => merge(row));
      board = rotateRight(rotateRight(rotateRight(board)));
    } else if (direction === "down") {
      board = rotateRight(board);
      board = board.map((row) => merge([...row].reverse()).reverse());
      board = rotateRight(rotateRight(rotateRight(board)));
    }

    if (!boardsEqual(previous, board)) {
      spawnTile();
      renderBoard();
    }

    if (!canMove()) {
      shell.status.textContent = "Bạn đã hết nước đi. Bấm Khởi động lại game để thử lại.";
      shell.status.className = "game-shell__status status-negative";
    }
  }

  function onKeyDown(event) {
    const map = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    const direction = map[event.key];
    if (direction) {
      event.preventDefault();
      move(direction);
    }
  }

  function onButtonClick(event) {
    const button = event.target.closest("[data-move]");
    if (button) {
      move(button.dataset.move);
    }
  }

  spawnTile();
  spawnTile();
  renderBoard();
  wrapper.addEventListener("click", onButtonClick);
  window.addEventListener("keydown", onKeyDown);

  return {
    cleanup() {
      wrapper.removeEventListener("click", onButtonClick);
      window.removeEventListener("keydown", onKeyDown);
    }
  };
}
function mountTicTacArena(api) {
  const shell = createGameShell(api.root, {
    label: "strategy board",
    title: "Tic-Tac Arena",
    hint: "Bạn là X, máy là O.",
    status: "Bạn đánh trước. Chọn ô trống để đi nước."
  });

  let board = Array(9).fill("");
  let score = 0;
  let locked = false;
  let aiTimer = 0;

  const wrapper = document.createElement("div");
  wrapper.className = "tic-panel";
  wrapper.innerHTML = `
    <div class="tic-toolbar">
      <span class="tic-status" data-tic-status>Bạn đánh trước. Chọn ô trống để đi nước.</span>
      <button type="button" class="inline-button" data-reset-round>Round mới</button>
    </div>
    <div class="tic-grid" data-tic-grid></div>
  `;

  shell.body.appendChild(wrapper);
  const statusLabel = wrapper.querySelector("[data-tic-status]");
  const grid = wrapper.querySelector("[data-tic-grid]");

  function winningLine(mark) {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return lines.find((line) => line.every((index) => board[index] === mark));
  }

  function emptyCells() {
    return board.map((value, index) => ({ value, index })).filter((item) => item.value === "");
  }

  function chooseAiMove() {
    const empties = emptyCells().map((item) => item.index);
    for (const index of empties) {
      board[index] = "O";
      if (winningLine("O")) {
        board[index] = "";
        return index;
      }
      board[index] = "";
    }
    for (const index of empties) {
      board[index] = "X";
      if (winningLine("X")) {
        board[index] = "";
        return index;
      }
      board[index] = "";
    }
    if (board[4] === "") {
      return 4;
    }
    return empties[Math.floor(Math.random() * empties.length)];
  }

  function render() {
    grid.innerHTML = board.map((mark, index) => `<button type="button" class="tic-cell" data-cell="${index}">${mark}</button>`).join("");
  }

  function finishRound(message, tone) {
    locked = true;
    statusLabel.textContent = message;
    shell.status.textContent = message;
    shell.status.className = `game-shell__status status-${tone}`;
  }

  function resetRound() {
    window.clearTimeout(aiTimer);
    board = Array(9).fill("");
    locked = false;
    statusLabel.textContent = "Bạn đánh trước. Chọn ô trống để đi nước.";
    shell.status.textContent = "Bạn đánh trước. Chọn ô trống để đi nước.";
    shell.status.className = "game-shell__status status-neutral";
    render();
  }

  function checkBoardAfterPlayer() {
    if (winningLine("X")) {
      score += 100;
      api.setScore(score);
      finishRound("Bạn đã thắng vòng này.", "positive");
      return true;
    }
    if (emptyCells().length === 0) {
      finishRound("Hòa rồi. Thử round mới.", "neutral");
      return true;
    }
    return false;
  }

  function aiTurn() {
    const move = chooseAiMove();
    if (typeof move !== "number") {
      finishRound("Hòa rồi. Thử round mới.", "neutral");
      return;
    }
    board[move] = "O";
    render();
    if (winningLine("O")) {
      finishRound("Máy đã thắng vòng này.", "negative");
      return;
    }
    if (emptyCells().length === 0) {
      finishRound("Hòa rồi. Thử round mới.", "neutral");
      return;
    }
    locked = false;
    statusLabel.textContent = "Lượt của bạn.";
    shell.status.textContent = "Lượt của bạn.";
    shell.status.className = "game-shell__status status-neutral";
  }

  function onClick(event) {
    const resetButton = event.target.closest("[data-reset-round]");
    if (resetButton) {
      resetRound();
      return;
    }

    const cell = event.target.closest("[data-cell]");
    if (!cell || locked) {
      return;
    }

    const index = Number(cell.dataset.cell);
    if (board[index] !== "") {
      return;
    }

    board[index] = "X";
    render();
    if (checkBoardAfterPlayer()) {
      return;
    }

    locked = true;
    statusLabel.textContent = "Máy đang nghĩ nước...";
    aiTimer = window.setTimeout(aiTurn, 320);
  }

  api.setScore(0);
  render();
  wrapper.addEventListener("click", onClick);
  return { cleanup() { window.clearTimeout(aiTimer); wrapper.removeEventListener("click", onClick); } };
}

function mountReflexArena(api) {
  const shell = createGameShell(api.root, {
    label: "reflex test",
    title: "Reflex Arena",
    hint: "Bạn có 25 giây để click càng nhiều càng tốt.",
    status: "Click vào mục tiêu ngay khi nó xuất hiện."
  });

  let score = 0;
  let timeLeft = 25;
  let countdownId = 0;
  let gameEnded = false;

  const wrapper = document.createElement("div");
  wrapper.className = "reflex-panel";
  wrapper.innerHTML = `
    <div class="reflex-toolbar">
      <span class="tic-status" data-reflex-time>Time: 25s</span>
      <button type="button" class="inline-button" data-reflex-reset>Bắt đầu lại</button>
    </div>
    <div class="reflex-arena" data-reflex-arena>
      <button type="button" class="reflex-target" data-target>+1</button>
    </div>
  `;

  shell.body.appendChild(wrapper);
  const arena = wrapper.querySelector("[data-reflex-arena]");
  const target = wrapper.querySelector("[data-target]");
  const timeLabel = wrapper.querySelector("[data-reflex-time]");

  function positionTarget() {
    const maxX = Math.max(0, arena.clientWidth - 72);
    const maxY = Math.max(0, arena.clientHeight - 72);
    target.style.left = `${Math.floor(Math.random() * (maxX + 1))}px`;
    target.style.top = `${Math.floor(Math.random() * (maxY + 1))}px`;
  }

  function reset() {
    score = 0;
    timeLeft = 25;
    gameEnded = false;
    api.setScore(0);
    timeLabel.textContent = "Time: 25s";
    shell.status.textContent = "Click vào mục tiêu ngay khi nó xuất hiện.";
    shell.status.className = "game-shell__status status-neutral";
    target.disabled = false;
    positionTarget();
  }

  function finish() {
    gameEnded = true;
    target.disabled = true;
    shell.status.textContent = "Hết giờ. Bấm Bắt đầu lại để thử thêm một lần.";
    shell.status.className = "game-shell__status status-positive";
  }

  function onClick(event) {
    const resetButton = event.target.closest("[data-reflex-reset]");
    if (resetButton) {
      reset();
      return;
    }

    if (!event.target.closest("[data-target]") || gameEnded) {
      return;
    }

    score += 1;
    api.setScore(score);
    positionTarget();
  }

  reset();
  countdownId = window.setInterval(() => {
    if (gameEnded) {
      return;
    }
    timeLeft -= 1;
    timeLabel.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      finish();
    }
  }, 1000);

  wrapper.addEventListener("click", onClick);
  window.setTimeout(positionTarget, 0);
  return { cleanup() { window.clearInterval(countdownId); wrapper.removeEventListener("click", onClick); } };
}

function mountWordSprint(api) {
  const shell = createGameShell(api.root, {
    label: "word rush",
    title: "Word Sprint",
    hint: "6 từ, 45 giây, cố gắng ghi điểm tối đa.",
    status: "Sắp xếp lại chữ cái và nhập đáp án."
  });

  const rounds = shuffle([
    { word: "rocket", hint: "Được dùng để bay vào không gian." },
    { word: "puzzle", hint: "Thể loại game cần suy nghĩ." },
    { word: "arcade", hint: "Phong cách game nhanh, gọn, vui." },
    { word: "canvas", hint: "Thẻ HTML hay dùng để vẽ game." },
    { word: "winner", hint: "Người chiến thắng." },
    { word: "tactic", hint: "Kế hoạch để đánh bại đối thủ." },
    { word: "combo", hint: "Chuỗi điểm liên tiếp trong game." },
    { word: "speed", hint: "Độ nhanh." }
  ]).slice(0, 6);

  let index = 0;
  let score = 0;
  let timeLeft = 45;
  let timerId = 0;

  const wrapper = document.createElement("div");
  wrapper.className = "word-panel";
  wrapper.innerHTML = `
    <div class="word-toolbar">
      <span class="tic-status" data-word-time>Time: 45s</span>
      <span class="tic-status" data-word-round>Round 1/6</span>
    </div>
    <div class="word-display">
      <span class="word-hint" data-word-hint></span>
      <strong data-word-scramble></strong>
    </div>
    <form class="word-form" data-word-form>
      <input type="text" autocomplete="off" placeholder="Nhập từ đúng..." data-word-input>
      <button type="submit" class="primary-button">Xác nhận</button>
      <button type="button" class="secondary-button" data-skip-word>Bỏ qua</button>
    </form>
    <div class="word-pills" data-word-history></div>
  `;

  shell.body.appendChild(wrapper);

  const timeLabel = wrapper.querySelector("[data-word-time]");
  const roundLabel = wrapper.querySelector("[data-word-round]");
  const hintLabel = wrapper.querySelector("[data-word-hint]");
  const scrambleLabel = wrapper.querySelector("[data-word-scramble]");
  const form = wrapper.querySelector("[data-word-form]");
  const input = wrapper.querySelector("[data-word-input]");
  const history = wrapper.querySelector("[data-word-history]");
  const submitButton = form.querySelector('[type="submit"]');
  const skipButton = wrapper.querySelector("[data-skip-word]");

  function scrambleWord(word) {
    const letters = word.toUpperCase().split("");
    let shuffled = shuffle(letters).join("");
    if (shuffled === word.toUpperCase()) {
      shuffled = shuffle(letters).join("");
    }
    return shuffled;
  }

  function renderRound() {
    if (index >= rounds.length) {
      window.clearInterval(timerId);
      shell.status.textContent = "Bạn đã hoàn thành hết các từ. Bấm Khởi động lại game để chơi lại.";
      shell.status.className = "game-shell__status status-positive";
      input.disabled = true;
      submitButton.disabled = true;
      skipButton.disabled = true;
      return;
    }

    const round = rounds[index];
    roundLabel.textContent = `Round ${index + 1}/${rounds.length}`;
    hintLabel.textContent = `Gợi ý: ${round.hint}`;
    scrambleLabel.textContent = scrambleWord(round.word);
    input.value = "";
    input.focus();
  }

  function markHistory(text, good) {
    const pill = document.createElement("span");
    pill.className = `word-pill ${good ? "word-pill--good" : ""}`;
    pill.textContent = text;
    history.appendChild(pill);
  }

  function finish() {
    input.disabled = true;
    submitButton.disabled = true;
    skipButton.disabled = true;
    shell.status.textContent = "Hết giờ. Bấm Khởi động lại game để bắt đầu lại.";
    shell.status.className = "game-shell__status status-negative";
  }

  function advance(correct) {
    const round = rounds[index];
    if (correct) {
      score += 150;
      api.setScore(score);
      markHistory(`+150 ${round.word.toUpperCase()}`, true);
    } else {
      markHistory(`Skip ${round.word.toUpperCase()}`, false);
    }
    index += 1;
    renderRound();
  }

  function onSubmit(event) {
    event.preventDefault();
    if (index >= rounds.length) {
      return;
    }
    const round = rounds[index];
    const guess = input.value.trim().toLowerCase();
    if (!guess) {
      return;
    }
    if (guess === round.word) {
      shell.status.textContent = "Chính xác. Sang từ tiếp theo.";
      shell.status.className = "game-shell__status status-positive";
      advance(true);
    } else {
      shell.status.textContent = "Chưa đúng. Thử lại hoặc bỏ qua.";
      shell.status.className = "game-shell__status status-negative";
      input.select();
    }
  }

  function onClick(event) {
    const skip = event.target.closest("[data-skip-word]");
    if (skip && index < rounds.length) {
      shell.status.textContent = "Đã bỏ qua. Chuyển sang từ tiếp theo.";
      shell.status.className = "game-shell__status status-neutral";
      advance(false);
    }
  }

  api.setScore(0);
  renderRound();
  form.addEventListener("submit", onSubmit);
  wrapper.addEventListener("click", onClick);

  timerId = window.setInterval(() => {
    timeLeft -= 1;
    timeLabel.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      window.clearInterval(timerId);
      finish();
    }
  }, 1000);

  return {
    cleanup() {
      window.clearInterval(timerId);
      form.removeEventListener("submit", onSubmit);
      wrapper.removeEventListener("click", onClick);
    }
  };
}
function mountSimonPulse(api) {
  const shell = createGameShell(api.root, {
    label: "sequence memory",
    title: "Simon Pulse",
    hint: "Nhìn chuỗi màu rồi lặp lại chính xác.",
    status: "Bấm Bắt đầu để xem chuỗi đầu tiên."
  });

  let sequence = [];
  let playerStep = 0;
  let locked = true;
  let score = 0;
  let timeouts = [];

  const wrapper = document.createElement("div");
  wrapper.className = "simon-panel";
  wrapper.innerHTML = `
    <div class="typing-toolbar">
      <span class="tic-status" data-simon-level>Level 0</span>
      <button type="button" class="inline-button" data-simon-start>Bắt đầu</button>
    </div>
    <div class="simon-board">
      <div class="simon-grid">
        <button type="button" class="simon-pad" data-pad="0"></button>
        <button type="button" class="simon-pad" data-pad="1"></button>
        <button type="button" class="simon-pad" data-pad="2"></button>
        <button type="button" class="simon-pad" data-pad="3"></button>
      </div>
    </div>
  `;

  shell.body.appendChild(wrapper);
  const levelLabel = wrapper.querySelector("[data-simon-level]");
  const startButton = wrapper.querySelector("[data-simon-start]");
  const pads = [...wrapper.querySelectorAll("[data-pad]")];

  function clearTimers() {
    timeouts.forEach((timeout) => window.clearTimeout(timeout));
    timeouts = [];
  }

  function lightPad(index) {
    const pad = pads[index];
    pad.classList.add("is-lit");
    const timeout = window.setTimeout(() => pad.classList.remove("is-lit"), 280);
    timeouts.push(timeout);
  }

  function playSequence() {
    locked = true;
    shell.status.textContent = "Nhìn kỹ chuỗi màu đang chạy.";
    shell.status.className = "game-shell__status status-neutral";
    sequence.forEach((item, index) => {
      const timeout = window.setTimeout(() => lightPad(item), 520 * index + 250);
      timeouts.push(timeout);
    });
    const unlockTimer = window.setTimeout(() => {
      locked = false;
      shell.status.textContent = "Đến lượt bạn lặp lại chuỗi.";
      shell.status.className = "game-shell__status status-positive";
    }, sequence.length * 520 + 320);
    timeouts.push(unlockTimer);
  }

  function startNewGame() {
    clearTimers();
    sequence = [];
    playerStep = 0;
    score = 0;
    api.setScore(0);
    nextRound();
  }

  function nextRound() {
    playerStep = 0;
    sequence.push(Math.floor(Math.random() * 4));
    levelLabel.textContent = `Level ${sequence.length - 1}`;
    score = Math.max(0, (sequence.length - 1) * 100);
    api.setScore(score);
    playSequence();
  }

  function onClick(event) {
    const start = event.target.closest("[data-simon-start]");
    if (start) {
      startNewGame();
      return;
    }

    const pad = event.target.closest("[data-pad]");
    if (!pad || locked || sequence.length === 0) {
      return;
    }

    const value = Number(pad.dataset.pad);
    lightPad(value);
    if (value !== sequence[playerStep]) {
      locked = true;
      shell.status.textContent = "Sai nhịp rồi. Bấm Bắt đầu để chơi lại.";
      shell.status.className = "game-shell__status status-negative";
      return;
    }

    playerStep += 1;
    if (playerStep === sequence.length) {
      shell.status.textContent = "Chuỗi chính xác. Chuẩn bị vòng tiếp theo.";
      shell.status.className = "game-shell__status status-positive";
      const timeout = window.setTimeout(nextRound, 700);
      timeouts.push(timeout);
    }
  }

  wrapper.addEventListener("click", onClick);
  return {
    cleanup() {
      clearTimers();
      wrapper.removeEventListener("click", onClick);
    }
  };
}

function mountCodeBreaker(api) {
  const shell = createGameShell(api.root, {
    label: "logic cipher",
    title: "Code Breaker",
    hint: "Đoán mã 4 số không trùng nhau trong 8 lượt.",
    status: "Nhập 4 chữ số khác nhau rồi bấm đoán."
  });

  let attempts = 8;
  let finished = false;
  const answer = shuffle(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]).slice(0, 4).join("");

  const wrapper = document.createElement("div");
  wrapper.className = "code-panel";
  wrapper.innerHTML = `
    <div class="code-toolbar">
      <span class="tic-status" data-code-attempts>Attempts: 8</span>
      <button type="button" class="inline-button" data-code-reset>Chơi lại</button>
    </div>
    <form class="code-form" data-code-form>
      <input type="text" maxlength="4" placeholder="Ví dụ 1234" data-code-input>
      <button type="submit" class="code-submit">Đoán mã</button>
    </form>
    <div class="code-history">
      <div class="code-log" data-code-log></div>
    </div>
  `;

  shell.body.appendChild(wrapper);
  const attemptsLabel = wrapper.querySelector("[data-code-attempts]");
  const form = wrapper.querySelector("[data-code-form]");
  const input = wrapper.querySelector("[data-code-input]");
  const log = wrapper.querySelector("[data-code-log]");

  function appendLog(guess, exact, partial) {
    const row = document.createElement("div");
    row.className = "code-row";
    row.innerHTML = `
      <strong>${guess}</strong>
      <span>Đúng vị trí: ${exact} • Đúng số sai vị trí: ${partial}</span>
      <span>${attempts} lượt</span>
    `;
    log.prepend(row);
  }

  function finish(message, tone, score) {
    finished = true;
    api.setScore(score);
    input.disabled = true;
    form.querySelector('[type="submit"]').disabled = true;
    shell.status.textContent = message;
    shell.status.className = `game-shell__status status-${tone}`;
  }

  function onSubmit(event) {
    event.preventDefault();
    if (finished) {
      return;
    }

    const guess = input.value.trim();
    const uniqueDigits = new Set(guess.split(""));
    if (!/^\d{4}$/.test(guess) || uniqueDigits.size !== 4) {
      shell.status.textContent = "Mã hợp lệ phải có đúng 4 chữ số và không trùng nhau.";
      shell.status.className = "game-shell__status status-negative";
      input.select();
      return;
    }

    let exact = 0;
    let partial = 0;
    for (let index = 0; index < guess.length; index += 1) {
      if (guess[index] === answer[index]) {
        exact += 1;
      } else if (answer.includes(guess[index])) {
        partial += 1;
      }
    }

    attempts -= 1;
    attemptsLabel.textContent = `Attempts: ${attempts}`;
    appendLog(guess, exact, partial);

    if (exact === 4) {
      finish(`Giải mã thành công. Mã đúng là ${answer}.`, "positive", (attempts + 1) * 120);
      return;
    }

    if (attempts <= 0) {
      finish(`Hết lượt rồi. Mã đúng là ${answer}.`, "negative", 0);
      return;
    }

    shell.status.textContent = "Tiếp tục suy luận từ gợi ý vừa nhận.";
    shell.status.className = "game-shell__status status-neutral";
    input.value = "";
    input.focus();
  }

  wrapper.querySelector("[data-code-reset]").addEventListener("click", () => {
    mountActiveGame();
  });
  form.addEventListener("submit", onSubmit);
  api.setScore(0);
  input.focus();

  return {
    cleanup() {
      form.removeEventListener("submit", onSubmit);
    }
  };
}

function mountMinefieldMini(api) {
  const shell = createGameShell(api.root, {
    label: "grid risk",
    title: "Minefield Mini",
    hint: "Mở hết ô an toàn trên bàn 5x5.",
    status: "Chạm vào ô bất kỳ để bắt đầu lần mở đầu tiên."
  });

  const size = 5;
  const bombCount = 5;
  const bombs = new Set();
  const revealed = new Set();
  let finished = false;

  while (bombs.size < bombCount) {
    bombs.add(Math.floor(Math.random() * size * size));
  }

  const wrapper = document.createElement("div");
  wrapper.className = "typing-panel";
  wrapper.innerHTML = `
    <div class="typing-toolbar">
      <span class="tic-status">Safe cells: <strong data-mine-safe>0</strong>/20</span>
      <button type="button" class="inline-button" data-mine-reset>Chơi lại</button>
    </div>
    <div class="mine-board" data-mine-board></div>
  `;

  shell.body.appendChild(wrapper);
  const safeLabel = wrapper.querySelector("[data-mine-safe]");
  const board = wrapper.querySelector("[data-mine-board]");

  function adjacentIndexes(index) {
    const row = Math.floor(index / size);
    const col = index % size;
    const neighbors = [];
    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
        if (rowOffset === 0 && colOffset === 0) {
          continue;
        }
        const nextRow = row + rowOffset;
        const nextCol = col + colOffset;
        if (nextRow >= 0 && nextRow < size && nextCol >= 0 && nextCol < size) {
          neighbors.push(nextRow * size + nextCol);
        }
      }
    }
    return neighbors;
  }

  function countBombs(index) {
    return adjacentIndexes(index).filter((neighbor) => bombs.has(neighbor)).length;
  }

  function floodReveal(index) {
    const queue = [index];
    while (queue.length > 0) {
      const current = queue.shift();
      if (revealed.has(current) || bombs.has(current)) {
        continue;
      }
      revealed.add(current);
      if (countBombs(current) === 0) {
        adjacentIndexes(current).forEach((neighbor) => {
          if (!revealed.has(neighbor) && !bombs.has(neighbor)) {
            queue.push(neighbor);
          }
        });
      }
    }
  }

  function render() {
    safeLabel.textContent = String(revealed.size);
    board.innerHTML = Array.from({ length: size * size }, (_, index) => {
      const open = revealed.has(index);
      const bomb = bombs.has(index) && finished;
      const count = countBombs(index);
      const classNames = ["mine-cell"];
      if (open) {
        classNames.push("is-open");
      }
      if (bomb) {
        classNames.push("is-bomb");
      }
      const label = bomb ? "X" : open ? (count === 0 ? "" : count) : "";
      return `<button type="button" class="${classNames.join(" ")}" data-cell="${index}">${label}</button>`;
    }).join("");
    api.setScore(revealed.size * 20);
  }

  function finish(message, tone) {
    finished = true;
    shell.status.textContent = message;
    shell.status.className = `game-shell__status status-${tone}`;
    render();
  }

  function onClick(event) {
    const reset = event.target.closest("[data-mine-reset]");
    if (reset) {
      mountActiveGame();
      return;
    }

    const cell = event.target.closest("[data-cell]");
    if (!cell || finished) {
      return;
    }
    const index = Number(cell.dataset.cell);
    if (revealed.has(index)) {
      return;
    }

    if (bombs.has(index)) {
      finish("Bạn chạm phải mìn. Bấm Chơi lại để thử bản mới.", "negative");
      return;
    }

    floodReveal(index);
    render();
    if (revealed.size === size * size - bombCount) {
      finish("Bạn đã dọn sạch toàn bộ ô an toàn.", "positive");
    }
  }

  api.setScore(0);
  render();
  wrapper.addEventListener("click", onClick);
  return { cleanup() { wrapper.removeEventListener("click", onClick); } };
}

function mountTypingTurbo(api) {
  const shell = createGameShell(api.root, {
    label: "typing lane",
    title: "Typing Turbo",
    hint: "Gõ đúng càng nhiều từ càng tốt trong 30 giây.",
    status: "Nhập từ đang hiển thị rồi nhấn Enter."
  });

  const words = shuffle([
    "arcade", "neon", "matrix", "combo", "portal", "engine", "canvas", "score",
    "action", "dodge", "merge", "memory", "rhythm", "pixel", "rocket", "victory"
  ]);

  let index = 0;
  let score = 0;
  let timeLeft = 30;
  let timerId = 0;

  const wrapper = document.createElement("div");
  wrapper.className = "typing-panel";
  wrapper.innerHTML = `
    <div class="typing-toolbar">
      <span class="tic-status" data-typing-time>Time: 30s</span>
      <button type="button" class="inline-button" data-typing-reset>Chơi lại</button>
    </div>
    <div class="typing-panel__card">
      <span class="word-hint">Từ hiện tại</span>
      <strong class="typing-panel__word" data-typing-word></strong>
    </div>
    <form class="typing-form" data-typing-form>
      <input type="text" autocomplete="off" placeholder="Gõ lại chính xác từ trên..." data-typing-input>
      <button type="submit" class="primary-button">Gửi</button>
    </form>
  `;

  shell.body.appendChild(wrapper);
  const timeLabel = wrapper.querySelector("[data-typing-time]");
  const wordLabel = wrapper.querySelector("[data-typing-word]");
  const form = wrapper.querySelector("[data-typing-form]");
  const input = wrapper.querySelector("[data-typing-input]");

  function currentWord() {
    return words[index % words.length];
  }

  function renderWord() {
    wordLabel.textContent = currentWord().toUpperCase();
    input.value = "";
    input.focus();
  }

  function finish() {
    input.disabled = true;
    form.querySelector('[type="submit"]').disabled = true;
    shell.status.textContent = "Hết giờ. Bấm Chơi lại để reset thử thách typing.";
    shell.status.className = "game-shell__status status-negative";
  }

  function onSubmit(event) {
    event.preventDefault();
    const guess = input.value.trim().toLowerCase();
    if (!guess) {
      return;
    }
    if (guess === currentWord()) {
      score += 80;
      index += 1;
      api.setScore(score);
      shell.status.textContent = "Đúng rồi. Từ tiếp theo đã sẵn sàng.";
      shell.status.className = "game-shell__status status-positive";
      renderWord();
    } else {
      shell.status.textContent = "Sai rồi. Gõ lại thật chuẩn nhé.";
      shell.status.className = "game-shell__status status-negative";
      input.select();
    }
  }

  wrapper.querySelector("[data-typing-reset]").addEventListener("click", () => {
    mountActiveGame();
  });
  form.addEventListener("submit", onSubmit);
  api.setScore(0);
  renderWord();

  timerId = window.setInterval(() => {
    timeLeft -= 1;
    timeLabel.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      window.clearInterval(timerId);
      finish();
    }
  }, 1000);

  return {
    cleanup() {
      window.clearInterval(timerId);
      form.removeEventListener("submit", onSubmit);
    }
  };
}
