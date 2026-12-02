import { withStyles } from 'libraries/styles';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import moment from 'moment';
// import Button from '@mui/material/Button';
import FacebookIcon from '@mui/icons-material/Facebook';
import CallIcon from '@mui/icons-material/Call';
import IconButton from '@mui/material/IconButton';
import ChatIcon from '@mui/icons-material/Chat';
import styles from './styles';
import PhoneIcon from '@mui/icons-material/Phone';
import Languages from '../languages/languages';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import I18n from '../../../I18n/I18n';
import { useLocation } from 'react-router'
// import MenuIcon from '@mui/icons-material/Menu';

const Footer = ({ classes }) => (
    <div>
        <div className={classes.root1}>
            <AppBar position="static">
                <Toolbar>
                    <Grid className={classes.container} container sx={{ justifyContent: 'space-around' }}>
                        <Grid size={12} className={classes.ItemsAtCenter1}>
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
                        <Grid size={12} className={classes.ItemsAtCenter1}>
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
                        {/*<Grid size={3} className={classes.ItemsAtCenter}>*/}
                        {/*    <Typography>*/}
                        {/*        © 2000 -*/}
                        {/*        {' '}*/}
                        {/*        {moment().format('YYYY')}*/}
                        {/*        {' '}*/}
                        {/*        Pikounis,*/}
                        {/*        /!*<br/>*!/*/}
                        {/*        All Rights Reserved*/}
                        {/*    </Typography>*/}
                        {/*</Grid>*/}
                        <Grid className={classes.ItemsAtCenter1} size={12}>
                            <IconButton href="https://www.facebook.com/Pikounis-112467636890824/?hc_ref=ART0t1_dIxd6KaoN3pgnluoVuonRPIPwS6rXu0F3grjOfgD-obWlp2_YZLqeeTW4NF0&fref=nf&__xts__[0]=68.ARC-9pZH9mpmt_MIhq4DhjnhuZkppaBPMw0wnjpIgOQAuXhG0RVbFZ060IaRwcHwz9VwzZ0F6DWSG7SOmo952rrHVxNqu1ITGdWxbY3ZnF_-BNQdNcaFQ_DgTtMfffgNgtWlmq8hfc9AzRHBBygPq3Bsq8FuxVlpOoXxXWtZFD0NTxuKzXafqQ-nhr23dMyyJ-Lj5F3x8aKI73IdMAeAfRBQOIcY5arJvQRnGjs7h073X7FHbI8d2XEqFdDCrnEP2t4KP7kzKPI3yQimR79upZ0meaQtqVPtNk9kwwjAkY8ywxMnLfM&__tn__=kC-R/" target="_blank">
                                <FacebookIcon />
                            </IconButton>
                            <IconButton href="mailto:info@pikounis.gr" target="_blank">
                                <ChatIcon />
                            </IconButton>
                        </Grid>
                    </Grid>
                </Toolbar>
            </AppBar>
        </div>
        <div className={classes.root2}>
            <AppBar position="static">
                <Toolbar>
                    <Grid className={classes.container} container sx={{ justifyContent: 'space-around' }}>
                        <Grid size={3} className={classes.ItemsAtCenter2}>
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
                        <Grid size={3} className={classes.ItemsAtCenter2}>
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
                        {/*<Grid size={3} className={classes.ItemsAtCenter}>*/}
                        {/*    <Typography>*/}
                        {/*        © 2000 -*/}
                        {/*        {' '}*/}
                        {/*        {moment().format('YYYY')}*/}
                        {/*        {' '}*/}
                        {/*        Pikounis,*/}
                        {/*        /!*<br/>*!/*/}
                        {/*        All Rights Reserved*/}
                        {/*    </Typography>*/}
                        {/*</Grid>*/}
                        <Grid className={classes.ItemsAtCenter2} size={3}>
                            <IconButton href="https://www.facebook.com/Pikounis-112467636890824/?hc_ref=ART0t1_dIxd6KaoN3pgnluoVuonRPIPwS6rXu0F3grjOfgD-obWlp2_YZLqeeTW4NF0&fref=nf&__xts__[0]=68.ARC-9pZH9mpmt_MIhq4DhjnhuZkppaBPMw0wnjpIgOQAuXhG0RVbFZ060IaRwcHwz9VwzZ0F6DWSG7SOmo952rrHVxNqu1ITGdWxbY3ZnF_-BNQdNcaFQ_DgTtMfffgNgtWlmq8hfc9AzRHBBygPq3Bsq8FuxVlpOoXxXWtZFD0NTxuKzXafqQ-nhr23dMyyJ-Lj5F3x8aKI73IdMAeAfRBQOIcY5arJvQRnGjs7h073X7FHbI8d2XEqFdDCrnEP2t4KP7kzKPI3yQimR79upZ0meaQtqVPtNk9kwwjAkY8ywxMnLfM&__tn__=kC-R/" target="_blank">
                                <FacebookIcon />
                            </IconButton>
                            <IconButton
                                onClick={console.log(useLocation().pathname)}
                            >
                                <CallIcon />
                            </IconButton>
                            <IconButton href="mailto:info@pikounis.gr" target="_blank">
                                <ChatIcon />
                            </IconButton>
                            {/*<Languages />*/}
                        </Grid>
                    </Grid>
                </Toolbar>
            </AppBar>
        </div>
    </div>

);

export default withStyles(styles)(Footer);
