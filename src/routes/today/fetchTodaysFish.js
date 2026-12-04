// The fish in the shop today, by the name customers know them by. The shop's
// app (onefish) serves just the list of names, e.g. ["Γαρίδα","Λαυράκι"],
// from a small function; staff choose there which fish may show.
// VITE_FISH_URL=<test function URL> yarn start  → read the app's test project
const PROD_URL = 'https://todaysfish-u7ctkth6rq-uc.a.run.app';
export const FISH_URL = import.meta.env.VITE_FISH_URL || PROD_URL;

/** Keeps only non-empty strings. */
export const parseTodaysFish = (json) => (Array.isArray(json) ? json : [])
    .filter((name) => typeof name === 'string' && name.trim());

/** Throws when the list can't be loaded. */
export const fetchTodaysFish = async ({ signal } = {}) => {
    const res = await fetch(FISH_URL, { signal });
    if (!res.ok) throw new Error(`todaysFish: HTTP ${res.status}`);
    return parseTodaysFish(await res.json());
};
