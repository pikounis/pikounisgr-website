import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';
import { withStyles } from 'libraries/styles';
import { useMediaQuery } from '@mui/material';
import I18n from '../I18n/I18n';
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