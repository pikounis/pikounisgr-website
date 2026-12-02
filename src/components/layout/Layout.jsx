import { useEffect } from 'react';
import { useLocation } from 'react-router';
import NavBar from './components/navBar';
import Footer from './components/footer';

const Layout = ({ children }) => {
    const { pathname } = useLocation();

    // Start each page at the top, like a normal page load.
    // (Braces matter: newer browsers return a Promise from scrollTo, and an effect
    // must return nothing or a cleanup function.)
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div>
            <NavBar />
            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default Layout;
