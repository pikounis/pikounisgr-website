/* eslint-disable */

import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import PhoneIcon from '@mui/icons-material/Phone';
import Typography from '@mui/material/Typography';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import I18n from '../../../I18n/I18n';
import Toolbar from '@mui/material/Toolbar';
import { withStyles } from 'libraries/styles';
import styles from '../footer/styles';
import AppBar from '@mui/material/AppBar';

const InfoBar = ({ classes }) => (
    <Toolbar className={classes.bar}>
        <Grid className={classes.container} container sx={{ justifyContent: 'space-around' }}>
            <Grid className={classes.ItemsAtCenter}>
                <IconButton
                    href="tel:+302108011311"
                    target="_blank"
                >
                    <PhoneIcon/>
                </IconButton>
                <Typography variant="h6">
                    +30 210 8011 311
                </Typography>
            </Grid>
            <Grid className={classes.ItemsAtCenter}>
                <IconButton
                    href="https://goo.gl/maps/LoCPQQCewioNfxKx8"
                    target="_blank"
                >
                    <LocationOnIcon/>
                </IconButton>
                <Typography variant="h6">
                    <I18n t="address"/>
                </Typography>
            </Grid>
        </Grid>
    </Toolbar>
);

export default withStyles(styles)(InfoBar);
