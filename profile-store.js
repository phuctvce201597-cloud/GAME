const PLAYER_NAME_KEY = "dinhkhoi:player-name";

export function getPlayerName() {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) || "DINH KHOI Guest";
  } catch (error) {
    return "DINH KHOI Guest";
  }
}

export function setPlayerName(name) {
  const nextName = String(name || "").trim().slice(0, 24) || "DINH KHOI Guest";
  try {
    localStorage.setItem(PLAYER_NAME_KEY, nextName);
  } catch (error) {
    // Ignore storage failures.
  }
  return nextName;
}
