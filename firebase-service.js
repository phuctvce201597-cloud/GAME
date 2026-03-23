import { firebaseConfig } from "./firebase-config.js";

let databaseBundlePromise = null;

async function loadBundle() {
  if (!databaseBundlePromise) {
    databaseBundlePromise = Promise.all([
      import("https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js")
    ])
      .then(([appSdk, dbSdk]) => {
        const app = appSdk.getApps().length > 0 ? appSdk.getApp() : appSdk.initializeApp(firebaseConfig);
        const db = dbSdk.getDatabase(app);
        return { appSdk, dbSdk, db };
      })
      .catch((error) => {
        console.warn("Firebase leaderboard unavailable:", error);
        return null;
      });
  }
  return databaseBundlePromise;
}

function normalizeEntries(snapshot) {
  const rows = [];
  snapshot.forEach((child) => {
    rows.push({ id: child.key, ...child.val() });
  });
  return rows
    .filter((item) => typeof item.score === "number")
    .sort((left, right) => right.score - left.score)
    .slice(0, 12);
}

export async function subscribeGlobalLeaderboard(limit, onUpdate) {
  const bundle = await loadBundle();
  if (!bundle) {
    onUpdate({ online: false, entries: [] });
    return () => {};
  }

  const { dbSdk, db } = bundle;
  const rankingQuery = dbSdk.query(
    dbSdk.ref(db, "leaderboard/global"),
    dbSdk.orderByChild("score"),
    dbSdk.limitToLast(limit)
  );

  return dbSdk.onValue(
    rankingQuery,
    (snapshot) => {
      onUpdate({ online: true, entries: normalizeEntries(snapshot) });
    },
    (error) => {
      console.warn("Firebase leaderboard read failed:", error);
      onUpdate({ online: false, entries: [] });
    }
  );
}

export async function submitScoreOnline({ playerName, gameId, gameTitle, score }) {
  const bundle = await loadBundle();
  if (!bundle) {
    return { ok: false, reason: "firebase-unavailable" };
  }

  const safeName = String(playerName || "DINH KHOI Guest").trim().slice(0, 24) || "DINH KHOI Guest";
  const { dbSdk, db } = bundle;
  const payload = {
    playerName: safeName,
    gameId,
    gameTitle,
    score: Math.max(0, Math.floor(score || 0)),
    createdAt: Date.now()
  };

  try {
    await dbSdk.push(dbSdk.ref(db, "leaderboard/global"), payload);
    await dbSdk.push(dbSdk.ref(db, `leaderboard/byGame/${gameId}`), payload);
    return { ok: true };
  } catch (error) {
    console.warn("Firebase leaderboard write failed:", error);
    return { ok: false, reason: "write-failed" };
  }
}
