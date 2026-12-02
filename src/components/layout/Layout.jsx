import { useTheme } from '@mui/material/styles';
import { withStyles } from 'libraries/styles';
import { useMediaQuery } from '@mui/material';
import SimpleMenu from './components/simpleMenu';
import styles from './styles';
import SimpleTabs from './components/simpleTabs';
import Footer from './components/footer';

const Layout = ({ classes, children }) => {
    const theme = useTheme();
    // MUI v5+ down() is exclusive; down('lg') matches v4's inclusive down('md').
    const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

    return (
        <div className={classes.root}>
            {isMobile ? <SimpleMenu /> : <SimpleTabs />}

            {children}
            <Footer />
        </div>
    );
};

export default withStyles(styles)(Layout);
