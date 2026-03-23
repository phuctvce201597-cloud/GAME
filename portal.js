import {
  games,
  getGenres,
  getGameById,
  getRelatedGames,
  getBestScore,
  getBestScores,
  setBestScore,
  getFavorites,
  toggleFavorite,
  getRecentGames,
  rememberGame,
  getPlayCounts,
  incrementPlayCount,
  getChallengeHistory,
  buildTodayChallenge,
  markChallengeComplete,
  isChallengeComplete,
  getTotalBestScore,
  getGameRatingSummary,
  getAllReviews,
  getChallengeStreak
} from "./data.js";
import { mountGame, renderThumbnail } from "./engines.js";
import { createSoundManager } from "./sound.js";
import { subscribeGlobalLeaderboard, submitScoreOnline } from "./firebase-service.js";
import { getPlayerName, setPlayerName } from "./profile-store.js";

const formatNumber = new Intl.NumberFormat("vi-VN");
const todayChallenge = buildTodayChallenge();
const releaseOrder = { "Ultra drop": 4, "New wave": 3, "Fresh drop": 2, "Core line": 1 };
const sound = createSoundManager();
const state = {
  activeGameId: todayChallenge.game.id,
  genre: "all",
  query: "",
  sort: "recommended",
  currentScore: 0,
  inlineTheater: false,
  onlineLeaderboard: { online: false, entries: [] }
};

let currentGameMount = null;
let currentStageClickHandler = null;
let onlineUnsubscribe = () => {};
let ui = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  ui = {
    audioToggle: document.querySelector("[data-audio-toggle]"),
    statTotalGames: document.getElementById("stat-total-games"),
    statTotalGenres: document.getElementById("stat-total-genres"),
    statFavorites: document.getElementById("stat-favorites"),
    statChallenge: document.getElementById("stat-challenge"),
    heroCanvas: document.querySelector("[data-hero-canvas]"),
    heroTitle: document.getElementById("hero-highlight-title"),
    heroText: document.getElementById("hero-highlight-text"),
    heroGenre: document.getElementById("hero-highlight-genre"),
    heroDifficulty: document.getElementById("hero-highlight-difficulty"),
    heroRelease: document.getElementById("hero-highlight-release"),
    heroChallengeName: document.getElementById("hero-challenge-name"),
    heroFavoritesCopy: document.getElementById("hero-favorites-copy"),
    heroBestTotal: document.getElementById("hero-best-total"),
    onlineStatus: document.querySelector("[data-online-status]"),
    onlineLeaderboard: document.querySelector("[data-online-leaderboard]"),
    challengeGame: document.getElementById("challenge-game"),
    challengeDescription: document.getElementById("challenge-description"),
    challengeTarget: document.getElementById("challenge-target"),
    challengeReward: document.getElementById("challenge-reward"),
    challengeStatus: document.getElementById("challenge-status"),
    challengeProgress: document.getElementById("challenge-progress"),
    achievementGrid: document.querySelector("[data-achievement-grid]"),
    spotlightList: document.querySelector("[data-spotlight-list]"),
    recentList: document.querySelector("[data-recent-list]"),
    favoriteList: document.querySelector("[data-favorite-list]"),
    profileTitle: document.querySelector("[data-profile-title]"),
    profileSummary: document.querySelector("[data-profile-summary]"),
    profileChips: document.querySelector("[data-profile-chips]"),
    profileProgress: document.querySelector("[data-profile-progress]"),
    profileProgressCopy: document.querySelector("[data-profile-progress-copy]"),
    profileActivity: document.querySelector("[data-profile-activity]"),
    profileMetrics: document.querySelector("[data-profile-metrics]"),
    playerNameInput: document.querySelector("[data-player-name-input]"),
    savePlayerName: document.querySelector("[data-save-player-name]"),
    playerNameStatus: document.querySelector("[data-player-name-status]"),
    searchInput: document.querySelector("[data-search-input]"),
    sortSelect: document.querySelector("[data-sort-select]"),
    genreChips: document.querySelector("[data-genre-chips]"),
    gameGrid: document.querySelector("[data-game-grid]"),
    emptyState: document.querySelector("[data-empty-state]"),
    playerShell: document.querySelector("[data-player-shell]"),
    playerTitle: document.querySelector("[data-player-title]"),
    playerSummary: document.querySelector("[data-player-summary]"),
    currentScore: document.querySelector("[data-current-score]"),
    bestScore: document.querySelector("[data-best-score]"),
    playCount: document.querySelector("[data-play-count]"),
    playerRating: document.querySelector("[data-player-rating]"),
    release: document.querySelector("[data-release]"),
    playerRoot: document.querySelector("[data-player-root]"),
    playerTheater: document.querySelector("[data-player-theater]"),
    playerDetail: document.querySelector("[data-player-detail]"),
    playerRandom: document.querySelector("[data-player-random]"),
    controlsList: document.querySelector("[data-controls-list]"),
    featuresList: document.querySelector("[data-features-list]"),
    relatedList: document.querySelector("[data-related-list]"),
    leaderboardList: document.querySelector("[data-leaderboard-list]"),
    metaGrid: document.querySelector("[data-meta-grid]"),
    playChallenge: document.querySelector("[data-play-challenge]"),
    openChallengeDetail: document.querySelector("[data-open-challenge-detail]")
  };

  bindEvents();
  ui.playerNameInput.value = getPlayerName();
  renderGenreChips();
  renderCollections();
  renderOnlineLeaderboard();
  renderLibrary();
  renderLeaderboard();
  renderMetaGrid();
  renderAchievements();
  renderChallenge();
  renderProfile();
  updateGlobalStats();
  syncAudioButton();
  activateGame(state.activeGameId, { recordPlay: false });
  bootOnlineLeaderboard();
}

function bindEvents() {
  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.querySelector(button.dataset.scroll);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  ui.audioToggle.addEventListener("click", () => {
    const enabled = sound.toggle();
    syncAudioButton();
    if (enabled) {
      sound.play("launch", 0.9);
    }
  });

  ui.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    renderLibrary();
  });

  ui.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    sound.play("tap", 0.5);
    renderLibrary();
  });

  ui.genreChips.addEventListener("click", (event) => {
    const button = event.target.closest("[data-genre]");
    if (!button) {
      return;
    }
    state.genre = button.dataset.genre;
    sound.play("flip", 0.55);
    renderGenreChips();
    renderLibrary();
  });

  [ui.gameGrid, ui.spotlightList, ui.recentList, ui.favoriteList, ui.relatedList].forEach((container) => {
    container.addEventListener("click", handleGameActionClick);
  });

  ui.playChallenge.addEventListener("click", () => {
    sound.play("hype", 0.8);
    activateGame(todayChallenge.game.id, { recordPlay: true, scrollToPlayer: true });
  });

  ui.openChallengeDetail.addEventListener("click", () => openDetailPage(todayChallenge.game.id));
  ui.playerDetail.addEventListener("click", () => openDetailPage(state.activeGameId));
  ui.playerRandom.addEventListener("click", () => {
    const pool = games.filter((game) => game.id !== state.activeGameId);
    const next = pool[Math.floor(Math.random() * pool.length)] || games[0];
    sound.play("launch", 0.7);
    activateGame(next.id, { recordPlay: true, scrollToPlayer: true });
  });
  ui.playerTheater.addEventListener("click", togglePlayerTheater);
  ui.savePlayerName.addEventListener("click", savePlayerAlias);
  ui.playerNameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      savePlayerAlias();
    }
  });

  document.addEventListener("fullscreenchange", syncPlayerTheaterButton);
  window.addEventListener("beforeunload", () => {
    currentGameMount?.cleanup?.();
    onlineUnsubscribe?.();
  });
}

function savePlayerAlias() {
  const name = setPlayerName(ui.playerNameInput.value);
  ui.playerNameInput.value = name;
  ui.playerNameStatus.textContent = `Tên BXH hiện tại: ${name}`;
  ui.playerNameStatus.className = "challenge-status status-positive";
  sound.play("success", 0.7);
  renderProfile();
}

function syncAudioButton() {
  ui.audioToggle.textContent = sound.isEnabled() ? "Âm thanh bật" : "Âm thanh tắt";
}

async function bootOnlineLeaderboard() {
  const unsubscribe = await subscribeGlobalLeaderboard(10, (payload) => {
    state.onlineLeaderboard = payload;
    renderOnlineLeaderboard();
  });
  onlineUnsubscribe = typeof unsubscribe === "function" ? unsubscribe : () => {};
}

function handleGameActionClick(event) {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    toggleGameFavorite(favoriteButton.dataset.favorite);
    return;
  }
  const detailButton = event.target.closest("[data-detail]");
  if (detailButton) {
    openDetailPage(detailButton.dataset.detail);
    return;
  }
  const playButton = event.target.closest("[data-play]");
  if (playButton) {
    activateGame(playButton.dataset.play, { recordPlay: true, scrollToPlayer: true });
    return;
  }
  const card = event.target.closest("[data-card]");
  if (card) {
    activateGame(card.dataset.card, { recordPlay: true });
  }
}

function openDetailPage(gameId) {
  window.location.href = `game.html?id=${encodeURIComponent(gameId)}`;
}

function toggleGameFavorite(gameId) {
  toggleFavorite(gameId);
  sound.play("flip", 0.6);
  renderCollections();
  renderLibrary();
  renderMetaGrid();
  renderAchievements();
  renderProfile();
  updateGlobalStats();
}

function activateGame(gameId, options = {}) {
  const { recordPlay = true, scrollToPlayer = false } = options;
  const game = getGameById(gameId);
  state.activeGameId = game.id;
  state.currentScore = 0;

  if (recordPlay) {
    rememberGame(game.id);
    incrementPlayCount(game.id);
    sound.play("launch", 0.7);
  }

  updateHero(game);
  renderChallenge();
  renderCollections();
  renderLibrary();
  renderLeaderboard();
  renderMetaGrid();
  renderAchievements();
  renderProfile();
  updateGlobalStats();
  updatePlayerPanel(game);
  mountActiveGame(game);

  if (scrollToPlayer) {
    document.querySelector("#player")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function mountActiveGame(game) {
  currentGameMount?.cleanup?.();
  if (currentStageClickHandler) {
    ui.playerRoot.removeEventListener("click", currentStageClickHandler);
  }
  ui.playerRoot.innerHTML = "";
  currentGameMount = mountGame(ui.playerRoot, game, {
    sound,
    setScore(score) {
      handleScoreUpdate(game, score);
    },
    remount() {
      activateGame(game.id, { recordPlay: false });
    }
  });
  currentStageClickHandler = () => sound.play("tap", 0.35);
  ui.playerRoot.addEventListener("click", currentStageClickHandler);
}

function handleScoreUpdate(game, rawScore) {
  const score = Math.max(0, Math.floor(rawScore || 0));
  if (score === state.currentScore) {
    return;
  }

  state.currentScore = score;
  ui.currentScore.textContent = formatNumber.format(score);

  if (score > 0 && score % 20 === 0) {
    sound.play("score", 0.45);
  }

  const previousBest = getBestScore(game.id);
  const best = setBestScore(game.id, score);
  ui.bestScore.textContent = formatNumber.format(best);

  if (game.id === todayChallenge.game.id && score >= todayChallenge.target && !isChallengeComplete(todayChallenge.key)) {
    markChallengeComplete(todayChallenge.key);
    sound.play("success", 0.9);
    renderChallenge();
    renderAchievements();
    renderProfile();
    updateGlobalStats();
  }

  if (best !== previousBest) {
    sound.play("hype", 0.7);
    submitScoreOnline({
      playerName: getPlayerName(),
      gameId: game.id,
      gameTitle: game.title,
      score: best
    });
    renderLeaderboard();
    renderMetaGrid();
    renderProfile();
    updateGlobalStats();
  }
}

function updateHero(game) {
  ui.heroTitle.textContent = game.title;
  ui.heroText.textContent = game.description;
  ui.heroGenre.textContent = game.genre;
  ui.heroDifficulty.textContent = game.difficulty;
  ui.heroRelease.textContent = game.releaseLabel;
  renderThumbnail(ui.heroCanvas, game);
}

function updatePlayerPanel(game) {
  const playCount = getPlayCounts()[game.id] || 0;
  const rating = getGameRatingSummary(game.id);
  ui.playerTitle.textContent = game.title;
  ui.playerSummary.textContent = game.description;
  ui.currentScore.textContent = formatNumber.format(0);
  ui.bestScore.textContent = formatNumber.format(getBestScore(game.id));
  ui.playCount.textContent = formatNumber.format(playCount);
  ui.playerRating.textContent = rating.count > 0 ? `${rating.average.toFixed(1)} / 5` : "No rating";
  ui.release.textContent = game.releaseLabel;
  ui.playerDetail.textContent = `Trang chi tiết • ${game.title}`;
  ui.controlsList.innerHTML = game.controls.map((item) => `<li>${item}</li>`).join("");
  ui.featuresList.innerHTML = `<div class="word-pills">${game.features.map((item) => `<span class="word-pill">${item}</span>`).join("")}</div>`;
  ui.relatedList.innerHTML = getRelatedGames(game.id, 5)
    .map((item) => `<button type="button" class="list-button" data-play="${item.id}"><strong>${item.title}</strong><small>${item.genre} • ${item.summary}</small></button>`)
    .join("");
}

function renderGenreChips() {
  ui.genreChips.innerHTML = getGenres()
    .map((genre) => {
      const isActive = genre === state.genre;
      const label = genre === "all" ? "Tất cả" : genre;
      return `<button type="button" class="chip ${isActive ? "is-active" : ""}" data-genre="${genre}">${label}</button>`;
    })
    .join("");
}

function renderLibrary() {
  const favorites = getFavorites();
  const playCounts = getPlayCounts();
  const filteredGames = getFilteredAndSortedGames();
  ui.emptyState.hidden = filteredGames.length > 0;
  ui.gameGrid.innerHTML = filteredGames
    .map((game) => {
      const isActive = game.id === state.activeGameId;
      const isFavorite = favorites.includes(game.id);
      const best = getBestScore(game.id);
      const plays = playCounts[game.id] || 0;
      const rating = getGameRatingSummary(game.id);
      return `
        <article class="game-card ${isActive ? "is-active" : ""}" data-card="${game.id}" style="--card-start:${game.colors[0]}; --card-end:${game.colors[1]}; --card-glow:${game.colors[0]}55">
          <div class="game-card__top">
            <span class="game-pill">${game.releaseLabel}</span>
            <button type="button" class="favorite-icon ${isFavorite ? "is-active" : ""}" data-favorite="${game.id}" aria-label="${isFavorite ? "Bo yeu thich" : "Them yeu thich"}">${isFavorite ? "★" : "☆"}</button>
          </div>
          <canvas class="game-card__cover" width="640" height="360" data-thumb-id="${game.id}"></canvas>
          <div class="game-card__head">
            <div>
              <h3>${game.title}</h3>
              <div class="game-card__tags">
                <span class="difficulty-pill">${game.genre}</span>
                <span class="difficulty-pill">${game.difficulty}</span>
              </div>
            </div>
          </div>
          <p class="game-card__desc">${game.summary}</p>
          <div class="rating-chip">
            <span class="rating-stars">${renderStars(rating.average)}</span>
            <small>${rating.count > 0 ? `${rating.average.toFixed(1)} từ ${rating.count} review` : "Chưa có review"}</small>
          </div>
          <div class="game-card__metrics">
            <span>Best ${formatNumber.format(best)}</span>
            <span>${formatNumber.format(plays)} plays</span>
            <span>${game.duration}</span>
          </div>
          <div class="game-card__actions">
            <button type="button" class="mini-button mini-button--primary" data-play="${game.id}">Choi ngay</button>
            <button type="button" class="mini-button" data-detail="${game.id}">Chi tiet</button>
          </div>
        </article>
      `;
    })
    .join("");

  ui.gameGrid.querySelectorAll("[data-thumb-id]").forEach((canvas) => {
    renderThumbnail(canvas, getGameById(canvas.dataset.thumbId));
  });
}

function getFilteredAndSortedGames() {
  const favorites = new Set(getFavorites());
  const playCounts = getPlayCounts();
  const activeGame = getGameById(state.activeGameId);
  const filtered = games.filter((game) => {
    const matchGenre = state.genre === "all" || game.genre === state.genre;
    const haystack = `${game.title} ${game.genre} ${game.summary} ${game.engine} ${game.releaseLabel}`.toLowerCase();
    const matchQuery = state.query === "" || haystack.includes(state.query);
    return matchGenre && matchQuery;
  });

  return filtered.sort((left, right) => {
    if (state.sort === "popular") {
      return (playCounts[right.id] || 0) - (playCounts[left.id] || 0) || left.title.localeCompare(right.title, "vi");
    }
    if (state.sort === "rated") {
      const leftRating = getGameRatingSummary(left.id);
      const rightRating = getGameRatingSummary(right.id);
      return rightRating.average - leftRating.average || rightRating.count - leftRating.count || left.title.localeCompare(right.title, "vi");
    }
    if (state.sort === "best-score") {
      return getBestScore(right.id) - getBestScore(left.id) || left.title.localeCompare(right.title, "vi");
    }
    if (state.sort === "newest") {
      return (releaseOrder[right.releaseLabel] || 0) - (releaseOrder[left.releaseLabel] || 0) || left.title.localeCompare(right.title, "vi");
    }
    if (state.sort === "az") {
      return left.title.localeCompare(right.title, "vi");
    }
    const leftRating = getGameRatingSummary(left.id);
    const rightRating = getGameRatingSummary(right.id);
    const leftScore = computeRecommendedScore(left, { favorites, playCounts, activeGame, rating: leftRating });
    const rightScore = computeRecommendedScore(right, { favorites, playCounts, activeGame, rating: rightRating });
    return rightScore - leftScore || left.title.localeCompare(right.title, "vi");
  });
}

function computeRecommendedScore(game, context) {
  return (game.spotlight ? 36 : 0)
    + (context.favorites.has(game.id) ? 42 : 0)
    + ((context.playCounts[game.id] || 0) * 4)
    + (getBestScore(game.id) * 0.12)
    + (context.rating.average * 10)
    + (context.rating.count * 1.5)
    + (game.genre === context.activeGame.genre ? 16 : 0)
    + (game.engine === context.activeGame.engine ? 10 : 0)
    + ((releaseOrder[game.releaseLabel] || 0) * 5);
}

function renderCollections() {
  const favorites = getFavorites().map((gameId) => getGameById(gameId)).filter(Boolean);
  const recent = getRecentGames().map((gameId) => getGameById(gameId)).filter(Boolean);
  const spotlight = games.filter((game) => game.spotlight).slice(0, 6);
  ui.spotlightList.innerHTML = buildListMarkup(spotlight, "play");
  ui.recentList.innerHTML = recent.length > 0 ? buildListMarkup(recent, "play") : '<p class="empty-state">Chua co game nao duoc mo. Hay bam Choi ngay o mot game bat ky de bat dau.</p>';
  ui.favoriteList.innerHTML = favorites.length > 0 ? buildListMarkup(favorites, "detail") : '<p class="empty-state">Ban chua ghim game nao. Bam ngoi sao tren card de tao bo suu tap rieng.</p>';
}

function buildListMarkup(items, action) {
  return items
    .map((game) => {
      const rating = getGameRatingSummary(game.id);
      return `<button type="button" class="${action === "play" ? "recent-button" : "list-button"}" data-${action}="${game.id}"><strong>${game.title}</strong><small>${game.genre} • ${rating.count > 0 ? `${rating.average.toFixed(1)}★` : "new local"} • ${game.summary}</small></button>`;
    })
    .join("");
}

function renderOnlineLeaderboard() {
  if (!state.onlineLeaderboard.online) {
    ui.onlineStatus.textContent = "BXH online dang o che do cho ket noi. Firebase se tu dong hoat dong khi database/rules san sang.";
    ui.onlineStatus.className = "challenge-status";
    ui.onlineLeaderboard.innerHTML = '<p class="leaderboard-empty">Online leaderboard chua co du lieu hoac chua ket noi duoc. Local leaderboard van chay binh thuong.</p>';
    return;
  }

  ui.onlineStatus.textContent = `Dang dong bo realtime • ten hien thi: ${getPlayerName()}`;
  ui.onlineStatus.className = "challenge-status status-positive";
  ui.onlineLeaderboard.innerHTML = state.onlineLeaderboard.entries.length > 0
    ? state.onlineLeaderboard.entries.map((entry, index) => `<div class="rank-row"><span class="rank-badge">#${index + 1}</span><div><strong>${entry.playerName || "DK Guest"}</strong><small>${entry.gameTitle || "Arcade"}</small></div><strong>${formatNumber.format(entry.score || 0)}</strong></div>`).join("")
    : '<p class="leaderboard-empty">Chua co diem online nao duoc day len. Hay pha best score de mo hang dau tien.</p>';
}

function renderChallenge() {
  const best = getBestScore(todayChallenge.game.id);
  const currentValue = state.activeGameId === todayChallenge.game.id ? Math.max(best, state.currentScore) : best;
  const progress = Math.min(100, Math.round((currentValue / todayChallenge.target) * 100));
  const completed = isChallengeComplete(todayChallenge.key);
  const remaining = Math.max(0, todayChallenge.target - currentValue);
  ui.challengeGame.textContent = todayChallenge.game.title;
  ui.challengeDescription.textContent = todayChallenge.game.description;
  ui.challengeTarget.textContent = `Target ${formatNumber.format(todayChallenge.target)}`;
  ui.challengeReward.textContent = todayChallenge.reward;
  ui.challengeProgress.style.width = `${progress}%`;
  ui.challengeStatus.textContent = completed ? `Challenge hom nay da xong. Badge ${todayChallenge.reward} da duoc mo khoa tren may nay.` : `Con ${formatNumber.format(remaining)} diem nua de hoan thanh challenge hom nay.`;
  ui.challengeStatus.className = `challenge-status ${completed ? "status-positive" : ""}`;
}

function renderAchievements() {
  const favorites = getFavorites().length;
  const bestScores = Object.values(getBestScores());
  const highestSingle = bestScores.length > 0 ? Math.max(...bestScores) : 0;
  const streak = getChallengeStreak();
  ui.achievementGrid.innerHTML = [
    { title: "Daily reward", text: `Vuot ${formatNumber.format(todayChallenge.target)} diem o ${todayChallenge.game.title} de mo ${todayChallenge.reward}.`, value: isChallengeComplete(todayChallenge.key) ? "Unlocked" : "Live" },
    { title: "Collector", text: `Ban da ghim ${favorites} game vao kho favorite cuc bo.`, value: favorites >= 6 ? "On fire" : `${favorites}/12` },
    { title: "High score", text: `Moc diem don cao nhat hien tai cua ban la ${formatNumber.format(highestSingle)}.`, value: highestSingle > 0 ? "Climbing" : "Start" },
    { title: "Challenge streak", text: `Chuoi challenge lien tiep hien tai la ${streak} ngay tren trinh duyet nay.`, value: streak > 0 ? `x${streak}` : "Fresh" }
  ].map((item) => `<article class="achievement-card"><span class="badge-pill badge-pill--subtle">${item.value}</span><h4>${item.title}</h4><p>${item.text}</p></article>`).join("");
}

function renderLeaderboard() {
  const rows = games.map((game) => ({ game, score: getBestScore(game.id) })).filter((entry) => entry.score > 0).sort((left, right) => right.score - left.score).slice(0, 10);
  ui.leaderboardList.innerHTML = rows.length > 0
    ? rows.map((entry, index) => `<div class="rank-row"><span class="rank-badge">#${index + 1}</span><div><strong>${entry.game.title}</strong><small>${entry.game.genre} • ${getGameRatingSummary(entry.game.id).count > 0 ? `${getGameRatingSummary(entry.game.id).average.toFixed(1)}★` : "new local"}</small></div><strong>${formatNumber.format(entry.score)}</strong></div>`).join("")
    : '<p class="leaderboard-empty">Bang xep hang local se hien sau khi ban dat diem o mot vai game.</p>';
}

function renderMetaGrid() {
  const playCounts = Object.values(getPlayCounts());
  const totalSessions = playCounts.reduce((total, value) => total + value, 0);
  const gamesTouched = playCounts.filter((value) => value > 0).length;
  const completedChallenges = Object.keys(getChallengeHistory()).length;
  const reviewCount = getAllReviews().length;
  ui.metaGrid.innerHTML = [
    { label: "Tong best local", value: formatNumber.format(getTotalBestScore()) },
    { label: "Luot mo game", value: formatNumber.format(totalSessions) },
    { label: "Game da cham", value: formatNumber.format(gamesTouched) },
    { label: "Review local", value: formatNumber.format(reviewCount) },
    { label: "Challenge xong", value: formatNumber.format(completedChallenges) }
  ].map((item) => `<article class="achievement-card"><h4>${item.value}</h4><p>${item.label}</p></article>`).join("");
}

function renderProfile() {
  const snapshot = buildProfileSnapshot();
  ui.profileTitle.textContent = `${snapshot.tier} • Lv.${snapshot.level}`;
  ui.profileSummary.textContent = snapshot.summary;
  ui.profileChips.innerHTML = [`<span class="badge-pill">${snapshot.signatureGenre}</span>`, `<span class="badge-pill badge-pill--subtle">${snapshot.streak} day streak</span>`, `<span class="badge-pill badge-pill--subtle">${snapshot.reviewCount} review</span>`, `<span class="badge-pill badge-pill--subtle">${snapshot.playerName}</span>`].join("");
  ui.profileProgress.style.width = `${snapshot.progress}%`;
  ui.profileProgressCopy.textContent = `Con ${formatNumber.format(snapshot.nextTarget - snapshot.power)} diem suc manh arcade nua de len cap.`;
  ui.playerNameStatus.textContent = `Tên BXH hiện tại: ${snapshot.playerName}`;
  ui.profileActivity.innerHTML = snapshot.activity.map((item) => `<article class="activity-row"><span class="badge-pill badge-pill--subtle">${item.label}</span><strong>${item.title}</strong><small>${item.text}</small></article>`).join("");
  ui.profileMetrics.innerHTML = [
    { label: "Arcade power", value: formatNumber.format(snapshot.power), text: "Tong hop tu best score, session, favorite, review va challenge streak." },
    { label: "Top genre", value: snapshot.signatureGenre, text: "The loai duoc uu ai nhat theo hanh vi choi va favorite hien tai." },
    { label: "Best build", value: snapshot.topGameTitle, text: "Game dang giu tong diem local hoac muc gan ket cao nhat cua ban." },
    { label: "Review mood", value: snapshot.reviewTone, text: "Cam nhan chung cua ban qua luot review local trong portal nay." }
  ].map((item) => `<article class="achievement-card profile-metric-card"><span>${item.label}</span><h4>${item.value}</h4><p>${item.text}</p></article>`).join("");
}

function buildProfileSnapshot() {
  const playCounts = getPlayCounts();
  const favorites = getFavorites();
  const reviews = getAllReviews();
  const recent = getRecentGames().map((gameId) => getGameById(gameId)).filter(Boolean);
  const totalSessions = Object.values(playCounts).reduce((sum, value) => sum + value, 0);
  const reviewCount = reviews.length;
  const streak = getChallengeStreak();
  const power = getTotalBestScore() + totalSessions * 90 + favorites.length * 120 + reviewCount * 80 + streak * 260;
  const level = Math.max(1, Math.floor(power / 900) + 1);
  const nextTarget = level * 900;
  const previousTarget = (level - 1) * 900;
  const progress = Math.max(8, Math.min(100, Math.round(((power - previousTarget) / (nextTarget - previousTarget || 1)) * 100)));
  const tiers = ["Arcade Rookie", "Neon Pilot", "Combo Hunter", "Portal Ace", "Grid Master", "Galaxy Legend", "Ultra Dominion"];
  const tier = tiers[Math.min(tiers.length - 1, Math.floor((level - 1) / 3))];
  const signatureGenre = resolveSignatureGenre(playCounts, favorites);
  const topGame = games.slice().sort((left, right) => (getBestScore(right.id) + (playCounts[right.id] || 0) * 8) - (getBestScore(left.id) + (playCounts[left.id] || 0) * 8))[0] || games[0];
  const lastReview = reviews[0];
  const playerName = getPlayerName();
  const reviewTone = reviewCount === 0 ? "Silent observer" : reviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount >= 4 ? "High energy" : "Balanced critic";
  const activity = [];
  if (recent[0]) {
    activity.push({ label: "Recent", title: recent[0].title, text: `Vua cham vao ${recent[0].genre} va co the tiep tuc choi ngay tu portal.` });
  }
  activity.push(isChallengeComplete(todayChallenge.key)
    ? { label: "Challenge", title: todayChallenge.reward, text: `Challenge hom nay da duoc mo khoa qua game ${todayChallenge.game.title}.` }
    : { label: "Challenge", title: todayChallenge.game.title, text: `Challenge hom nay van dang mo voi target ${formatNumber.format(todayChallenge.target)} diem.` });
  if (lastReview) {
    const reviewGame = getGameById(lastReview.gameId);
    activity.push({ label: "Review", title: reviewGame.title, text: `${lastReview.rating} sao • ${lastReview.text || "Da de lai rating nhanh cho build nay."}` });
  }
  if (favorites[0]) {
    const favoriteGame = getGameById(favorites[0]);
    activity.push({ label: "Favorite", title: favoriteGame.title, text: `Dang nam o dau bo suu tap favorite cua ban tren may nay.` });
  }
  while (activity.length < 4) {
    activity.push({ label: "Portal", title: "Player signal", text: "Tiep tuc choi them vai game nua de he thong profile nhan dien gu cua ban ro hon." });
  }
  return {
    level,
    tier,
    power,
    nextTarget,
    progress,
    streak,
    reviewCount,
    signatureGenre,
    topGameTitle: topGame.title,
    reviewTone,
    playerName,
    summary: `${playerName} hien nghieng ve ${signatureGenre.toLowerCase()}, co ${formatNumber.format(totalSessions)} session va ${formatNumber.format(reviewCount)} review local trong ĐÌNH KHÔI Arcade.`,
    activity: activity.slice(0, 4)
  };
}

function resolveSignatureGenre(playCounts, favorites) {
  const genreWeights = new Map();
  games.forEach((game) => {
    const weight = (playCounts[game.id] || 0) * 3 + (favorites.includes(game.id) ? 5 : 0) + (getBestScore(game.id) > 0 ? 2 : 0);
    genreWeights.set(game.genre, (genreWeights.get(game.genre) || 0) + weight);
  });
  const [bestGenre] = [...genreWeights.entries()].sort((left, right) => right[1] - left[1])[0] || ["Action"];
  return bestGenre;
}

function updateGlobalStats() {
  const favorites = getFavorites().length;
  const completedChallenges = Object.keys(getChallengeHistory()).length;
  ui.statTotalGames.textContent = formatNumber.format(games.length);
  ui.statTotalGenres.textContent = formatNumber.format(getGenres().length - 1);
  ui.statFavorites.textContent = formatNumber.format(favorites);
  ui.statChallenge.textContent = formatNumber.format(completedChallenges);
  ui.heroChallengeName.textContent = `${todayChallenge.game.title} • ${formatNumber.format(todayChallenge.target)}`;
  ui.heroFavoritesCopy.textContent = `${formatNumber.format(favorites)} game da ghim`;
  ui.heroBestTotal.textContent = `${formatNumber.format(getTotalBestScore())} diem tong`;
}

function togglePlayerTheater() {
  const shell = ui.playerShell;
  if (document.fullscreenElement === shell) {
    document.exitFullscreen();
    return;
  }
  if (state.inlineTheater) {
    state.inlineTheater = false;
    shell.classList.remove("is-theater");
    syncPlayerTheaterButton();
    return;
  }
  if (shell.requestFullscreen) {
    shell.requestFullscreen().catch(() => {
      state.inlineTheater = true;
      shell.classList.add("is-theater");
      syncPlayerTheaterButton();
    });
  } else {
    state.inlineTheater = true;
    shell.classList.add("is-theater");
    syncPlayerTheaterButton();
  }
}

function syncPlayerTheaterButton() {
  const active = document.fullscreenElement === ui.playerShell || state.inlineTheater;
  ui.playerTheater.textContent = active ? "Thu nhỏ stage" : "Mở 16:9 lớn";
  document.body.style.overflow = active ? "hidden" : "";
  if (!active) {
    ui.playerShell.classList.remove("is-theater");
  }
}

function renderStars(average) {
  const filled = Math.max(0, Math.min(5, Math.round(average)));
  return `${"★".repeat(filled)}${"☆".repeat(5 - filled)}`;
}
