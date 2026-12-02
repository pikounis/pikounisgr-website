/* eslint-disable */

import React from 'react';
import Typography from '@mui/material/Typography';
import I18n from '../../components/I18n/I18n';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import styles from './styles';
import { withStyles } from 'libraries/styles';
import map from '../../assets/maps/map.png';
import IconButton from '@mui/material/IconButton';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import fishbg from '../../assets/fishbg.png';
import SimpleMenu from './components/SimpleMenu/SimpleMenu';
// import { spacing } from '@material-ui/system';



const Contact = ({ classes }) => (
    <Container className={classes.container}>
        <div className={classes.spacer} />
        <Typography
            variant="h3"
            className={classes.title}
        >
            <I18n t="contact" />
        </Typography>
        <div className={classes.phoneDiv}>
            <IconButton
                href="tel:+302108011311"
                target="_blank"
            >
                <PhoneIcon/>
            </IconButton>
            <Typography>
                {/*<I18n t="" />*/}
                +30 210 8011 311
            </Typography>
        </div>
        <div className={classes.phoneDiv}>
            <IconButton
                href="mailto:info@pikounis.gr"
                target="_blank"
            >
                <EmailIcon/>
            </IconButton>
            <Typography>
                {/*<I18n t="" />*/}
                info@pikounis.gr
            </Typography>
        </div>
        <div className={classes.phoneDiv}>
            <SimpleMenu />
            <Typography>
                <I18n t="address" />
            </Typography>
        </div>
        <div className={classes.phoneDiv}>
            {/*<AccessTimeIcon />*/}
            <Typography>
                <I18n t="timeOpen" />
            </Typography>
        </div>
        <div className={classes.spacer} />
    </Container>
);

export default withStyles(styles)(Contact);
