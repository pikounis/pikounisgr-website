import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import logo from 'assets/logo-small.png';
import styles from './styles';

const PHONE = '+30 210 8011 311';
const PHONE_HREF = 'tel:+302108011311';

const links = [
    { to: '/', label: 'home' },
    { to: '/today', label: 'today' },
    { to: '/yacht-supplies', label: 'yachtSupplies' },
    { to: '/gallery', label: 'gallery' },
    { to: '/awards', label: 'awards' },
    { to: '/contact', label: 'contact' },
];

const NavBar = ({ classes }) => {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Add a shadow once the page has scrolled under the bar.
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 4);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navLinks = (className, onClick) => links.map(({ to, label }) => (
        <I18n.NavLink
            key={to}
            to={to}
            end
            onClick={onClick}
            className={({ isActive }) => `${className} ${isActive ? classes.active : ''}`}
        >
            <I18n t={label} />
        </I18n.NavLink>
    ));

    return (
        <AppBar
            position="sticky"
            elevation={0}
            className={`${classes.bar} ${scrolled ? classes.scrolled : ''}`}
        >
            <Toolbar className={classes.toolbar}>
                <I18n.Link to="/" className={classes.brand} aria-label="Pikounis">
                    <img src={logo} alt="" className={classes.logo} />
                </I18n.Link>

                <nav className={classes.desktopNav} aria-label="Main">
                    {navLinks(classes.link)}
                </nav>

                <Button
                    href={PHONE_HREF}
                    variant="contained"
                    startIcon={<PhoneIcon />}
                    className={classes.callButton}
                    disableElevation
                >
                    {PHONE}
                </Button>

                <div className={classes.mobileActions}>
                    <IconButton href={PHONE_HREF} aria-label={PHONE} className={classes.iconButton}>
                        <PhoneIcon />
                    </IconButton>
                    <IconButton
                        onClick={() => setMenuOpen(true)}
                        aria-label={I18n.getTranslation(location, 'menu')}
                        aria-expanded={menuOpen}
                        className={classes.iconButton}
                    >
                        <MenuIcon />
                    </IconButton>
                </div>
            </Toolbar>

            <Drawer
                anchor="right"
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                slotProps={{ paper: { className: classes.drawer } }}
            >
                <div className={classes.drawerHeader}>
                    <img src={logo} alt="Pikounis" className={classes.logo} />
                    <IconButton
                        onClick={() => setMenuOpen(false)}
                        aria-label={I18n.getTranslation(location, 'close')}
                    >
                        <CloseIcon />
                    </IconButton>
                </div>
                <nav className={classes.drawerNav} aria-label="Main">
                    {navLinks(classes.drawerLink, () => setMenuOpen(false))}
                </nav>
                <Button
                    href={PHONE_HREF}
                    variant="contained"
                    startIcon={<PhoneIcon />}
                    className={classes.drawerCall}
                    disableElevation
                >
                    {PHONE}
                </Button>
            </Drawer>
        </AppBar>
    );
};

export default withStyles(styles)(NavBar);
