// Local replacement for the unmaintained `react-router-i18n` package.
// Same API as before: createI18n(locales, translations) returns an <I18n t="key" />
// component, and NavLink/Link prefix `to` with the active locale.
import { forwardRef } from 'react';
import {
    Link as RRLink,
    NavLink as RRNavLink,
    matchPath,
    useLocation,
    useRouteMatch,
} from 'react-router-dom';

const hasKey = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

const dig = (obj, keys) => keys.reduce(
    (acc, key) => (acc && typeof acc === 'object' && hasKey(acc, key) ? acc[key] : null),
    obj,
);

const createI18n = (locales, translations, missingText = false) => {
    const [defaultLocale] = locales;
    const path = `/:locale(${locales.join('|')})?`;

    const getLocale = (pathname) => matchPath(pathname, { path })?.params?.locale || defaultLocale;

    const translate = (pathname, t, args, fallback = missingText) => {
        const keys = t.split('.');
        let value = dig(translations[getLocale(pathname)], keys);
        if (value === null) value = dig(translations[defaultLocale], keys);
        if (value === null) return fallback;
        return typeof value === 'function' ? value(args) : value;
    };

    // Reads the locale from the current URL, so it works anywhere inside the Router.
    const I18n = ({ t, args, children }) => {
        const { pathname } = useLocation();
        return <>{translate(pathname, t, args, children !== undefined ? children : missingText)}</>;
    };

    I18n.getTranslation = ({ pathname }, t, args = {}) => translate(pathname, t, args);

    return I18n;
};

const prefixPath = (to, locale) => (to[0] === '/' ? `/${locale}${to}` : `${locale}/${to}`);

const localize = (to, locale) => {
    if (!locale) return to;
    if (typeof to === 'string') return prefixPath(to, locale);
    if (typeof to === 'function') return (location) => localize(to(location), locale);
    if (to && typeof to.pathname === 'string') return { ...to, pathname: prefixPath(to.pathname, locale) };
    return to;
};

// Matches the old behaviour: the locale comes from the nearest matched <Route>'s params.
const withLocale = (Component) => {
    const Localized = forwardRef(({ to, ignoreLocale = false, ...rest }, ref) => {
        const { params } = useRouteMatch();
        return <Component ref={ref} to={ignoreLocale ? to : localize(to, params.locale)} {...rest} />;
    });
    Localized.displayName = `withLocale(${Component.displayName || 'Link'})`;
    return Localized;
};

const Link = withLocale(RRLink);
const NavLink = withLocale(RRNavLink);

export { createI18n, Link, NavLink };
