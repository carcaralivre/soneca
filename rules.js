// Soneca's settings and pure rules: no DOM and no browser.*, so `npm test` can
// cover them.

// The storage.local keys and their defaults, shared with the options page.
export const DEFAULTS = { minutes: 5, click: "discard-current" };

export const PRESETS = [1, 5, 10, 15, 30, 60];

export const plural = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`;

// The presets, plus a custom time set on the options page.
export const timeChoices = minutes => [...new Set([...PRESETS, minutes])].sort((a, b) => a - b);

// Whole minutes, at least one. Anything that isn't a number goes back to the default.
export const parseMinutes = value => Math.max(1, Math.round(Number(value)) || DEFAULTS.minutes);

// Tabs left alone unless the person asks for that very tab.
export const canSleep = tab => !tab.active && !tab.discarded && !tab.audible && !tab.pinned && tab.status === "complete";

export const isIdle = (tab, minutes, now) => canSleep(tab) && tab.lastAccessed < now - minutes * 60_000;
