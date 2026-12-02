import React from 'react';
// import Button from '@mui/material/Button';
import { withStyles } from 'libraries/styles';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import IconButton from '@mui/material/IconButton';
import styles from './styles';
import googleMaps from '../../../../assets/maps/gmaps.png';
import appleMaps from '../../../../assets/maps/apple_maps.png';
import waze from '../../../../assets/maps/waze.png';

const appleMapsUrl = `https://maps.apple.com/?${new URLSearchParams({
    address: 'Dionysou 70, 145 63 Kifissia, Greece',
    ll: '38.084063,23.816829',
    q: 'Dionysou 70',
    _ext: 'EiYpNz5JYS8KQ0AxwoNdtaXPN0A5tRNvvVULQ0BBjFq0qZHSN0BQBA==',
    t: 'm',
})}`;

function SimpleMenu({ classes }) {
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div>
            <IconButton aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick}>
                <LocationOnIcon />
            </IconButton>
            <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
            >
                <MenuItem
                    onClick={handleClose}
                    component="a"
                    href="https://goo.gl/maps/ESZbueKX27zMqM3Q8"
                >
                    <img
                        src={googleMaps}
                        className={classes.mapsLogo}
                        alt="Google Maps"
                    />
                    Google Maps
                </MenuItem>
                <MenuItem
                    onClick={handleClose}
                    component="a"
                    href={appleMapsUrl}
                >
                    <img
                        src={appleMaps}
                        className={classes.mapsLogo}
                        alt="Apple Maps"
                    />
                    Apple Maps
                </MenuItem>
                <MenuItem
                    onClick={handleClose}
                    component="a"
                    href="https://waze.com/ul/hswbbtuyzw"
                >
                    <img
                        src={waze}
                        className={classes.mapsLogo}
                        alt="Waze"
                    />
                    Waze
                </MenuItem>
            </Menu>
        </div>
    );
}

export default withStyles(styles)(SimpleMenu);
