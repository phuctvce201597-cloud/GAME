import {
  getGameById,
  getRelatedGames,
  getBestScore,
  setBestScore,
  getFavorites,
  toggleFavorite,
  rememberGame,
  getPlayCounts,
  incrementPlayCount,
  buildTodayChallenge,
  markChallengeComplete,
  isChallengeComplete,
  getGameReviews,
  addGameReview,
  getGameRatingSummary
} from "./data.js";
import { mountGame, renderThumbnail } from "./engines.js";
import { createSoundManager } from "./sound.js";
import { submitScoreOnline } from "./firebase-service.js";
import { getPlayerName } from "./profile-store.js";

const formatNumber = new Intl.NumberFormat("vi-VN");
const params = new URLSearchParams(window.location.search);
const game = getGameById(params.get("id"));
const todayChallenge = buildTodayChallenge();
const sound = createSoundManager();
const state = { currentScore: 0, selectedRating: 5, inlineTheater: false };

let currentMount = null;
let currentStageClickHandler = null;
let ui = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  ui = {
    audioToggle: document.querySelector("[data-detail-audio-toggle]"),
    title: document.querySelector("[data-detail-title]"),
    description: document.querySelector("[data-detail-description]"),
    genre: document.querySelector("[data-detail-genre]"),
    difficulty: document.querySelector("[data-detail-difficulty]"),
    duration: document.querySelector("[data-detail-duration]"),
    favorite: document.querySelector("[data-detail-favorite]"),
    copyLink: document.querySelector("[data-detail-copy-link]"),
    bestStat: document.querySelector("[data-detail-best]"),
    playStat: document.querySelector("[data-detail-plays]"),
    ratingStat: document.querySelector("[data-detail-rating]"),
    challengeStat: document.querySelector("[data-detail-challenge]"),
    playersStat: document.querySelector("[data-detail-players]"),
    heroCanvas: document.querySelector("[data-detail-hero-canvas]"),
    gallery: document.querySelector("[data-detail-gallery]"),
    playerShell: document.querySelector("[data-detail-player-shell]"),
    playerRoot: document.querySelector("[data-detail-player-root]"),
    currentScore: document.querySelector("[data-detail-current-score]"),
    bestScore: document.querySelector("[data-detail-best-score]"),
    release: document.querySelector("[data-detail-release]"),
    engine: document.querySelector("[data-detail-engine]"),
    controlsList: document.querySelector("[data-detail-controls]"),
    featureList: document.querySelector("[data-detail-features]"),
    challengeCard: document.querySelector("[data-detail-challenge-card]"),
    relatedList: document.querySelector("[data-detail-related]"),
    infoGrid: document.querySelector("[data-detail-info-grid]"),
    playNow: document.querySelector("[data-play-now]"),
    theater: document.querySelector("[data-detail-theater]"),
    copyStageLink: document.querySelector("[data-detail-copy-stage-link]"),
    ratingSummary: document.querySelector("[data-detail-rating-summary]"),
    reviewForm: document.querySelector("[data-review-form]"),
    reviewInput: document.querySelector("[data-review-input]"),
    reviewStatus: document.querySelector("[data-review-status]"),
    reviewList: document.querySelector("[data-review-list]"),
    starPicker: document.querySelector("[data-star-picker]")
  };

  document.title = `${game.title} | ĐÌNH KHÔI Arcade`;
  bindEvents();
  renderPage();
  syncAudioButton();
  mountCurrentGame(true);
}

function bindEvents() {
  ui.audioToggle.addEventListener("click", () => {
    const enabled = sound.toggle();
    syncAudioButton();
    if (enabled) { sound.play("launch", 0.8); }
  });
  ui.favorite.addEventListener("click", () => {
    toggleFavorite(game.id);
    sound.play("flip", 0.6);
    renderFavoriteButton();
  });
  ui.copyLink.addEventListener("click", () => copyCurrentLink(ui.copyLink));
  ui.copyStageLink.addEventListener("click", () => copyCurrentLink(ui.copyStageLink));
  ui.playNow.addEventListener("click", () => document.querySelector("#detail-player")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  ui.gallery.addEventListener("click", onRelatedNavigate);
  ui.relatedList.addEventListener("click", onRelatedNavigate);
  ui.theater.addEventListener("click", toggleDetailTheater);
  ui.starPicker.addEventListener("click", onStarPick);
  ui.reviewForm.addEventListener("submit", onReviewSubmit);
  document.addEventListener("fullscreenchange", syncDetailTheaterButton);
  window.addEventListener("beforeunload", () => currentMount?.cleanup?.());
}

function syncAudioButton() {
  ui.audioToggle.textContent = sound.isEnabled() ? "Âm thanh bật" : "Âm thanh tắt";
}

function onRelatedNavigate(event) {
  const button = event.target.closest("[data-detail]");
  if (button) {
    window.location.href = `game.html?id=${encodeURIComponent(button.dataset.detail)}`;
  }
}

function renderPage() {
  const playCount = getPlayCounts()[game.id] || 0;
  const rating = getGameRatingSummary(game.id);
  ui.title.textContent = game.title;
  ui.description.textContent = game.description;
  ui.genre.textContent = game.genre;
  ui.difficulty.textContent = game.difficulty;
  ui.duration.textContent = game.duration;
  ui.bestStat.textContent = formatNumber.format(getBestScore(game.id));
  ui.playStat.textContent = formatNumber.format(playCount);
  ui.ratingStat.textContent = rating.count > 0 ? `${rating.average.toFixed(1)} / 5` : "No rating";
  ui.challengeStat.textContent = formatNumber.format(game.challengeTarget);
  ui.playersStat.textContent = game.players;
  ui.bestScore.textContent = formatNumber.format(getBestScore(game.id));
  ui.currentScore.textContent = formatNumber.format(0);
  ui.release.textContent = game.releaseLabel;
  ui.engine.textContent = `${game.engine} engine`;
  renderFavoriteButton();
  renderThumbnail(ui.heroCanvas, game);
  renderGallery();
  renderControls();
  renderFeatures();
  renderChallengeCard();
  renderRelated();
  renderInfoGrid();
  renderRatingSummary();
  renderReviewList();
  renderStarPicker();
}

function renderFavoriteButton() {
  const isFavorite = getFavorites().includes(game.id);
  ui.favorite.className = `favorite-toggle ${isFavorite ? "is-active" : ""}`;
  ui.favorite.textContent = isFavorite ? "Da luu favorite" : "Luu vao favorite";
}

function renderGallery() {
  const previewGames = [game, ...getRelatedGames(game.id, 2)];
  ui.gallery.innerHTML = previewGames.map((item, index) => `
    <button type="button" class="detail-thumb ${item.id === game.id ? "is-active" : ""}" data-detail="${item.id}">
      <canvas width="640" height="360" data-gallery-thumb="${item.id}"></canvas>
      <div class="detail-thumb__copy"><strong>${index === 0 ? "Current build" : item.title}</strong><small>${index === 0 ? `${item.genre} • ${item.releaseLabel}` : item.summary}</small></div>
    </button>
  `).join("");
  ui.gallery.querySelectorAll("[data-gallery-thumb]").forEach((canvas) => renderThumbnail(canvas, getGameById(canvas.dataset.galleryThumb)));
}

function renderControls() {
  ui.controlsList.innerHTML = game.controls.map((item) => `<li>${item}</li>`).join("");
}

function renderFeatures() {
  ui.featureList.innerHTML = game.features.map((item) => `<span class="word-pill">${item}</span>`).join("");
}

function renderChallengeCard() {
  const completed = game.id === todayChallenge.game.id && isChallengeComplete(todayChallenge.key);
  const best = getBestScore(game.id);
  const target = game.id === todayChallenge.game.id ? todayChallenge.target : game.challengeTarget;
  const reward = game.id === todayChallenge.game.id ? todayChallenge.reward : game.reward;
  const remaining = Math.max(0, target - Math.max(best, state.currentScore));
  ui.challengeCard.innerHTML = `
    <h3>Challenge & milestones</h3>
    <div class="detail-chip-row"><span class="badge-pill">Target ${formatNumber.format(target)}</span><span class="badge-pill badge-pill--subtle">${reward}</span></div>
    <p class="challenge-status ${completed ? "status-positive" : ""}">${completed ? `Game nay chinh la challenge hom nay va ban da mo ${reward}.` : `Con ${formatNumber.format(remaining)} diem de cham target cua build nay.`}</p>
    <div class="progress-track"><span class="progress-fill" style="width:${Math.min(100, Math.round((Math.max(best, state.currentScore) / target) * 100))}%"></span></div>
  `;
}

function renderRelated() {
  ui.relatedList.innerHTML = getRelatedGames(game.id, 6).map((item) => `<button type="button" class="list-button" data-detail="${item.id}"><strong>${item.title}</strong><small>${item.genre} • ${item.summary}</small></button>`).join("");
}

function renderInfoGrid() {
  const rating = getGameRatingSummary(game.id);
  const items = [
    { label: "Mode", value: game.engine.toUpperCase(), text: `Day la bien the thuoc engine ${game.engine}, duoc chinh lai pacing va target cho ${game.title}.` },
    { label: "Release", value: game.releaseLabel, text: `Thuoc line ${game.releaseLabel.toLowerCase()}, giup portal co them nhieu game hon ma van giu gameplay dong nhat.` },
    { label: "Tempo", value: game.duration, text: `Moi session duoc thiet ke ngan gon trong khoang ${game.duration}, hop kieu portal Y8 de vao nhanh ra nhanh.` },
    { label: "Signal", value: rating.count > 0 ? `${rating.average.toFixed(1)}★` : "Fresh build", text: rating.count > 0 ? `Build nay da co ${rating.count} review local tren may nay.` : "Chua co review local nao, ban co the la nguoi dau tien dat nhan xet." }
  ];
  ui.infoGrid.innerHTML = items.map((item) => `<article class="collection-card detail-info-card"><span>${item.label}</span><h3>${item.value}</h3><p>${item.text}</p></article>`).join("");
}

function renderRatingSummary() {
  const summary = getGameRatingSummary(game.id);
  const reviews = getGameReviews(game.id);
  ui.ratingStat.textContent = summary.count > 0 ? `${summary.average.toFixed(1)} / 5` : "No rating";
  ui.ratingSummary.innerHTML = `
    <div class="rating-summary__score">${summary.count > 0 ? summary.average.toFixed(1) : "0.0"}</div>
    <div class="rating-summary__meta"><div class="rating-stars rating-stars--large">${renderStars(summary.average)}</div><strong>${summary.count > 0 ? `${summary.count} review local` : "Chưa có review"}</strong><small>${reviews[0] ? `Mới nhất: ${formatReviewDate(reviews[0].createdAt)}` : "Hay cho game nay mot danh gia dau tien."}</small></div>
  `;
}

function renderReviewList() {
  const reviews = getGameReviews(game.id);
  ui.reviewList.innerHTML = reviews.length === 0
    ? '<p class="review-empty">Chua co review nao cho build nay. Hay de lai cam nhan local dau tien.</p>'
    : reviews.slice(0, 8).map((review) => `<article class="review-card"><div class="review-card__head"><strong>${renderStars(review.rating)}</strong><span>${formatReviewDate(review.createdAt)}</span></div><p>${review.text || "Nguoi choi nay da gui mot rating nhanh ma khong de lai ghi chu."}</p></article>`).join("");
}

function renderStarPicker() {
  ui.starPicker.querySelectorAll("[data-star]").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.star) <= state.selectedRating);
  });
}

function onStarPick(event) {
  const button = event.target.closest("[data-star]");
  if (!button) return;
  state.selectedRating = Number(button.dataset.star);
  sound.play("flip", 0.5);
  renderStarPicker();
}

function onReviewSubmit(event) {
  event.preventDefault();
  addGameReview(game.id, state.selectedRating, ui.reviewInput.value.trim());
  ui.reviewInput.value = "";
  state.selectedRating = 5;
  sound.play("success", 0.7);
  renderStarPicker();
  renderRatingSummary();
  renderReviewList();
  renderInfoGrid();
  ui.reviewStatus.textContent = "Review local da duoc luu cho game nay.";
  ui.reviewStatus.className = "challenge-status status-positive";
}

function mountCurrentGame(recordPlay) {
  if (recordPlay) {
    rememberGame(game.id);
    incrementPlayCount(game.id);
    sound.play("launch", 0.7);
    ui.playStat.textContent = formatNumber.format(getPlayCounts()[game.id] || 0);
  }
  currentMount?.cleanup?.();
  if (currentStageClickHandler) {
    ui.playerRoot.removeEventListener("click", currentStageClickHandler);
  }
  ui.playerRoot.innerHTML = "";
  currentMount = mountGame(ui.playerRoot, game, {
    sound,
    setScore(score) { handleScoreUpdate(score); },
    remount() { mountCurrentGame(false); }
  });
  currentStageClickHandler = () => sound.play("tap", 0.35);
  ui.playerRoot.addEventListener("click", currentStageClickHandler);
}

function handleScoreUpdate(rawScore) {
  const score = Math.max(0, Math.floor(rawScore || 0));
  if (score === state.currentScore) return;
  state.currentScore = score;
  ui.currentScore.textContent = formatNumber.format(score);
  if (score > 0 && score % 20 === 0) { sound.play("score", 0.45); }
  const previousBest = getBestScore(game.id);
  const best = setBestScore(game.id, score);
  ui.bestStat.textContent = formatNumber.format(best);
  ui.bestScore.textContent = formatNumber.format(best);
  if (game.id === todayChallenge.game.id && score >= todayChallenge.target && !isChallengeComplete(todayChallenge.key)) {
    markChallengeComplete(todayChallenge.key);
    sound.play("success", 0.8);
  }
  if (best !== previousBest) {
    sound.play("hype", 0.7);
    submitScoreOnline({ playerName: getPlayerName(), gameId: game.id, gameTitle: game.title, score: best });
    renderChallengeCard();
    renderInfoGrid();
  }
}

function toggleDetailTheater() {
  const shell = ui.playerShell;
  if (document.fullscreenElement === shell) { document.exitFullscreen(); return; }
  if (state.inlineTheater) {
    state.inlineTheater = false;
    shell.classList.remove("is-theater");
    syncDetailTheaterButton();
    return;
  }
  if (shell.requestFullscreen) {
    shell.requestFullscreen().catch(() => {
      state.inlineTheater = true;
      shell.classList.add("is-theater");
      syncDetailTheaterButton();
    });
  } else {
    state.inlineTheater = true;
    shell.classList.add("is-theater");
    syncDetailTheaterButton();
  }
}

function syncDetailTheaterButton() {
  const active = document.fullscreenElement === ui.playerShell || state.inlineTheater;
  ui.theater.textContent = active ? "Thu nhỏ stage" : "Mở 16:9 lớn";
  document.body.style.overflow = active ? "hidden" : "";
  if (!active) { ui.playerShell.classList.remove("is-theater"); }
}

async function copyCurrentLink(button) {
  const value = window.location.href;
  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      copied = true;
    }
  } catch (error) { copied = false; }
  if (!copied) {
    const helper = document.createElement("input");
    helper.value = value;
    document.body.appendChild(helper);
    helper.select();
    try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
    helper.remove();
  }
  const original = button.textContent;
  button.textContent = copied ? "Đã copy link" : "Copy link thất bại";
  window.setTimeout(() => { button.textContent = original; }, 1400);
}

function renderStars(average) {
  const filled = Math.max(0, Math.min(5, Math.round(average)));
  return `${"★".repeat(filled)}${"☆".repeat(5 - filled)}`;
}

function formatReviewDate(timestamp) {
  return new Date(timestamp).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}
