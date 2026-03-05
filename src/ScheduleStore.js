// ScheduleStore.js
const KEY = "mySchedule_v1";

export function getSchedule() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

export function saveSchedule(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function isSaved(sessionId) {
  return getSchedule().some((s) => s.id === sessionId);
}

export function addToSchedule(session) {
  const current = getSchedule();
  if (current.some((s) => s.id === session.id)) return current; // prevent duplicates
  const updated = [...current, session];
  saveSchedule(updated);
  return updated;
}

export function removeFromSchedule(sessionId) {
  const updated = getSchedule().filter((s) => s.id !== sessionId);
  saveSchedule(updated);
  return updated;
}