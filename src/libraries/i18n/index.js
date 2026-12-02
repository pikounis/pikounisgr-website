// Local replacement for the unmaintained `react-router-i18n` package.
//
// createI18n(locales, translations) returns an <I18n t="key" /> component with helpers:
//   I18n.NavLink / I18n.Link  – links that keep the locale from the current URL
//   I18n.splitLocale(pathname) – { locale, path } with the URL's locale prefix removed
//   I18n.getTranslation(location, t, args)
// The first locale is the default and has no URL prefix (/gallery vs /en/gallery).
import { forwardRef } from 'react';
import {
    Link as RRLink,
    NavLink as RRNavLink,
    useLocation,
} from 'react-router-dom';

const hasKey = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

const dig = (obj, keys) => keys.reduce(
    (acc, key) => (acc && typeof acc === 'object' && hasKey(acc, key) ? acc[key] : null),
    obj,
);

const prefixPath = (to, locale) => (to[0] === '/' ? `/${locale}${to}` : `${locale}/${to}`);

const localize = (to, locale) => {
    if (!locale) return to;
    if (typeof to === 'string') return prefixPath(to, locale);
    if (typeof to === 'function') return (location) => localize(to(location), locale);
    if (to && typeof to.pathname === 'string') return { ...to, pathname: prefixPath(to.pathname, locale) };
    return to;
};

const createI18n = (locales, translations, missingText = false) => {
    const [defaultLocale] = locales;
    const prefixed = new RegExp(`^/(${locales.join('|')})(?=/|$)`);

    // locale is undefined when the URL has no locale prefix (i.e. the default locale).
    const splitLocale = (pathname) => {
        const match = pathname.match(prefixed);
        if (!match) return { locale: undefined, path: pathname };
        return { locale: match[1], path: pathname.slice(match[0].length) || '/' };
    };

    const translate = (pathname, t, args, fallback = missingText) => {
        const locale = splitLocale(pathname).locale || defaultLocale;
        const keys = t.split('.');
        let value = dig(translations[locale], keys);
        if (value === null) value = dig(translations[defaultLocale], keys);
        if (value === null) return fallback;
        return typeof value === 'function' ? value(args) : value;
    };

    const I18n = ({ t, args, children }) => {
        const { pathname } = useLocation();
        return <>{translate(pathname, t, args, children !== undefined ? children : missingText)}</>;
    };

    const withLocale = (Component) => {
        const Localized = forwardRef(({ to, ignoreLocale = false, ...rest }, ref) => {
            const { pathname } = useLocation();
            const { locale } = splitLocale(pathname);
            return <Component ref={ref} to={ignoreLocale ? to : localize(to, locale)} {...rest} />;
        });
        Localized.displayName = `withLocale(${Component.displayName || 'Link'})`;
        return Localized;
    };

    I18n.locales = locales;
    I18n.defaultLocale = defaultLocale;
    I18n.splitLocale = splitLocale;
    I18n.getTranslation = ({ pathname }, t, args = {}) => translate(pathname, t, args);
    I18n.Link = withLocale(RRLink);
    I18n.NavLink = withLocale(RRNavLink);

    return I18n;
};

export { createI18n };
