import React from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import RefLink from 'components/i18nLink';
import styles from './styles';

const SimpleMenu = ({ classes }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);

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
                className={classes.hamburger}
            >
                <MenuIcon />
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
                    to="/"
                    onClick={handleClose}
                >
                    <I18n t="home" />
                </MenuItem>
                <MenuItem
                    component={RefLink}
                    to="/yacht-supplies"
                    onClick={handleClose}
                >
                    <I18n t="yachtSupplies" />
                </MenuItem>
                <MenuItem
                    component={RefLink}
                    to="/gallery"
                    onClick={handleClose}
                >
                    <I18n t="gallery" />
                </MenuItem>
                <MenuItem
                    component={RefLink}
                    to="/awards"
                    onClick={handleClose}
                >
                    <I18n t="awards" />
                </MenuItem>
                <MenuItem
                    component={RefLink}
                    to="/contact"
                    onClick={handleClose}
                >
                    <I18n t="contact" />
                </MenuItem>
            </Menu>
        </div>
    );
};

export default withStyles(styles)(SimpleMenu);
