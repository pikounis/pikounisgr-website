import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { withStyles } from 'libraries/styles';
import NavBar from './components/navBar';
import Footer from './components/footer';

// At least a screen tall, with the content stretching, so the footer sits at
// the bottom even on a short page on a big screen.
const styles = {
    page: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        // Phones: the visible height, without the browser's bars
        '@supports (min-height: 100dvh)': { minHeight: '100dvh' },
    },
    main: { flex: '1 0 auto' },
};

const Layout = ({ children, classes }) => {
    const { pathname } = useLocation();

    // Start each page at the top, like a normal page load.
    // (Braces matter: newer browsers return a Promise from scrollTo, and an effect
    // must return nothing or a cleanup function.)
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className={classes.page}>
            <NavBar />
            <main className={classes.main}>{children}</main>
            <Footer />
        </div>
    );
};

export default withStyles(styles)(Layout);
