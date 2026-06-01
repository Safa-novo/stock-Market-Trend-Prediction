import { db } from './firebaseAdmin.js';

const memoryWatchlist = new Map();

function normalizeItem(item) {
  return {
    id: item.id,
    symbol: item.symbol,
    companyName: item.companyName || '',
    note: item.note || '',
    createdAt: item.createdAt || new Date().toISOString()
  };
}

export async function listWatchlist() {
  if (!db) {
    return [...memoryWatchlist.values()];
  }

  const snapshot = await db.collection('watchlist').orderBy('createdAt', 'desc').get();
  return snapshot.docs.map((doc) => normalizeItem({ id: doc.id, ...doc.data() }));
}

export async function addWatchlistItem(payload) {
  const item = normalizeItem({
    id: crypto.randomUUID(),
    symbol: payload.symbol.toUpperCase(),
    companyName: payload.companyName,
    note: payload.note
  });

  if (!db) {
    memoryWatchlist.set(item.id, item);
    return item;
  }

  const { id, ...doc } = item;
  await db.collection('watchlist').doc(id).set(doc);
  return item;
}

export async function removeWatchlistItem(id) {
  if (!db) {
    memoryWatchlist.delete(id);
    return;
  }

  await db.collection('watchlist').doc(id).delete();
}
