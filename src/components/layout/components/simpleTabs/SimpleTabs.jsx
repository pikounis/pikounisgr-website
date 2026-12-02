import { useLocation } from 'react-router';
import { withStyles } from 'libraries/styles';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import I18n from 'components/I18n/I18n';
import RefLink from 'components/i18nLink';
import styles from './styles';

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

// Tab order must match the <Tab> elements below.
const tabPaths = ['/', '/yacht-supplies', '/gallery', '/awards', '/contact'];

const SimpleTabs = ({ classes }) => {
    // Derive the selected tab from the URL (ignoring any /en prefix); false = no tab, e.g. /about.
    const { path } = I18n.splitLocale(useLocation().pathname);
    const index = tabPaths.indexOf(path.length > 1 ? path.replace(/\/$/, '') : path);
    const tabIndex = index === -1 ? false : index;

    return (
        <div className={classes.root}>
            <Tabs
                value={tabIndex}
                aria-label="simple tabs example"
                className={classes.theTabs}
                centered
            >
                <Tab
                    label={<I18n t="home" />}
                    {...a11yProps(0)}
                    component={RefLink}
                    to="/"
                />
                <Tab
                    label={<I18n t="yachtSupplies" />}
                    {...a11yProps(1)}
                    component={RefLink}
                    to="/yacht-supplies"
                />
                <Tab
                    label={<I18n t="gallery" />}
                    {...a11yProps(2)}
                    component={RefLink}
                    to="/gallery"
                />
                <Tab
                    label={<I18n t="awards" />}
                    {...a11yProps(3)}
                    component={RefLink}
                    to="/awards"
                />
                <Tab
                    label={<I18n t="contact" />}
                    {...a11yProps(4)}
                    component={RefLink}
                    to="/contact"
                />
            </Tabs>
        </div>
    );
};

export default withStyles(styles)(SimpleTabs);
