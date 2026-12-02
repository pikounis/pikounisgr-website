import React from 'react';
import { useLocation } from 'react-router';
import { withStyles } from 'libraries/styles';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import LanguageIcon from '@mui/icons-material/Language';
import IconButton from '@mui/material/IconButton';
import greece from 'assets/flags/greece.svg';
import uk from 'assets/flags/uk.svg';
// Flags for languages that are commented out in the menu below.
/* eslint-disable no-unused-vars */
import spain from 'assets/flags/spain.svg';
import france from 'assets/flags/france.svg';
import arabic from 'assets/flags/arabic.svg';
/* eslint-enable no-unused-vars */
import I18n from 'components/I18n/I18n';
import RefLink from 'components/i18nLink';
import styles from './styles';

function Languages({ classes }) {
    const [anchorEl, setAnchorEl] = React.useState(null);
    // Stay on the same page when switching language: /gallery <-> /en/gallery
    const { path } = I18n.splitLocale(useLocation().pathname);
    const greekPath = path;
    const englishPath = path === '/' ? '/en' : `/en${path}`;

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div>
            <IconButton
                aria-controls="simple-menu"
                aria-haspopup="true"
                onClick={handleClick}
                className={classes.language}
            >
                <LanguageIcon />
            </IconButton>
            <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
            >
                <MenuItem
                    component={RefLink}
                    to={greekPath}
                    ignoreLocale
                    onClick={handleClose}
                >
                    <img
                        src={greece}
                        className={classes.flagsLogo}
                        alt="Google Maps"
                    />
                    Ελληνικά
                </MenuItem>
                <MenuItem
                    component={RefLink}
                    to={englishPath}
                    ignoreLocale
                    onClick={handleClose}
                >
                    <img
                        src={uk}
                        className={classes.flagsLogo}
                        alt="Waze"
                    />
                    English
                </MenuItem>
                {/* <MenuItem */}
                {/*    component={RefLink} */}
                {/*    to="/" */}
                {/*    onClick={() => { */}
                {/*        changeRoute('/'); */}
                {/*        handleClose(); */}
                {/*    }} */}
                {/* > */}
                {/*    <img */}
                {/*        src={spain} */}
                {/*        className={classes.flagsLogo} */}
                {/*        alt="Waze" */}
                {/*    /> */}
                {/*    Español */}
                {/* </MenuItem> */}
                {/* <MenuItem */}
                {/*    component={RefLink} */}
                {/*    to="/" */}
                {/*    onClick={() => { */}
                {/*        changeRoute('/'); */}
                {/*        handleClose(); */}
                {/*    }} */}
                {/* > */}
                {/*    <img */}
                {/*        src={france} */}
                {/*        className={classes.flagsLogo} */}
                {/*        alt="Waze" */}
                {/*    /> */}
                {/*    Français */}
                {/* </MenuItem> */}
                {/* <MenuItem */}
                {/*    component={RefLink} */}
                {/*    to="/en" */}
                {/*    onClick={() => { */}
                {/*        changeRoute('/'); */}
                {/*        handleClose(); */}
                {/*    }} */}
                {/* > */}
                {/*    <img */}
                {/*        src={arabic} */}
                {/*        className={classes.flagsLogo} */}
                {/*        alt="Waze" */}
                {/*    /> */}
                {/*    العربية */}
                {/* </MenuItem> */}
            </Menu>
        </div>
    );
}

export default withStyles(styles)(Languages);
