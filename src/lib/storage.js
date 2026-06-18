// lib/storage.js
// Local storage persistence helpers for user-created opportunities.

const STORAGE_KEY = "vob_my_opportunities";

/**
 * Loads user-created opportunities from localStorage.
 * Returns an empty array if nothing is stored or parsing fails.
 */
export function loadMyOpportunities() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to load opportunities from localStorage", err);
    return [];
  }
}

/**
 * Saves the full list of user-created opportunities to localStorage.
 */
export function saveMyOpportunities(opportunities) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities));
  } catch (err) {
    console.error("Failed to save opportunities to localStorage", err);
  }
}
