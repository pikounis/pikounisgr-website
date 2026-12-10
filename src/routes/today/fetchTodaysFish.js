// The fish in the shop today, by the name customers know them by. The shop's
// app (onefish) serves the list from a small function, e.g.
// [{ "name": "Γαρίδα", "photo": "<id>" }, { "name": "Λαυράκι" }], and each
// fish's photo at <function>/photo/<id>. Staff choose there which fish show.
// VITE_FISH_URL=https://onefish-fish-dev.web.app yarn start  → the app's test project
// pikounis-today.web.app until today.pikounis.gr is connected; both are the
// same Firebase Hosting site, which caches the photos near the visitor
const PROD_URL = 'https://pikounis-today.web.app';
export const FISH_URL = import.meta.env.VITE_FISH_URL || PROD_URL;

const PHOTO_ID = /^[A-Za-z0-9]{1,64}$/;

/**
 * [{ name, photo }] → [{ name, photo: URL or null }]. Also reads the older
 * answer, a plain list of names.
 *
 * @returns {{ name: string, photo: string | null }[]}
 */
export const parseTodaysFish = (json) => (Array.isArray(json) ? json : [])
    .map((item) => (typeof item === 'string' ? { name: item } : item))
    .filter((item) => typeof item?.name === 'string' && item.name.trim())
    .map(({ name, photo }) => ({
        name,
        photo: typeof photo === 'string' && PHOTO_ID.test(photo)
            ? `${FISH_URL}/photo/${photo}`
            : null,
    }));

/**
 * The shop is closed on Sundays (Greek time, wherever the visitor is), so
 * there's no list. The app's function also answers [] then.
 */
export const isClosedToday = (now = new Date()) => new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Athens',
    weekday: 'short',
}).format(now) === 'Sun';

/** Throws when the list can't be loaded. */
export const fetchTodaysFish = async ({ signal } = {}) => {
    const res = await fetch(FISH_URL, { signal });
    if (!res.ok) throw new Error(`todaysFish: HTTP ${res.status}`);
    return parseTodaysFish(await res.json());
};
