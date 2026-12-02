import { withStyles } from 'libraries/styles';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import FacebookIcon from '@mui/icons-material/Facebook';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import logo from 'assets/logo-small.png';
import styles from './styles';
// Language switcher is ready but not shown yet; add <Languages /> next to the social icons.
// eslint-disable-next-line no-unused-vars
import Languages from '../languages/languages';
import I18n from '../../../I18n/I18n';

const PHONE = '+30 210 8011 311';
const PHONE_HREF = 'tel:+302108011311';
const EMAIL = 'info@pikounis.gr';
const FACEBOOK_URL = 'https://www.facebook.com/Pikounis-112467636890824/';
const MAPS_URL = 'https://goo.gl/maps/LoCPQQCewioNfxKx8';

const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' };

const contactLinks = [
    { icon: PhoneIcon, text: PHONE, href: PHONE_HREF },
    { icon: EmailIcon, text: EMAIL, href: `mailto:${EMAIL}` },
    {
        icon: LocationOnIcon, text: <I18n t="address" />, href: MAPS_URL, external: true,
    },
];

const Footer = ({ classes }) => (
    <footer className={classes.footer}>
        <Container maxWidth="lg">
            <Grid container spacing={{ xs: 4, md: 6 }} className={classes.grid}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <img src={logo} alt="Pikounis" className={classes.logo} />
                    <Typography className={classes.tagline}>
                        <I18n t="footerTagline" />
                    </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Typography component="h2" className={classes.heading}>
                        <I18n t="contact" />
                    </Typography>
                    <ul className={classes.list}>
                        {contactLinks.map(({
                            icon: Icon, text, href, external,
                        }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    className={classes.link}
                                    {...(external ? externalLinkProps : {})}
                                >
                                    <Icon className={classes.linkIcon} />
                                    {text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Typography component="h2" className={classes.heading}>
                        <I18n t="openingHours" />
                    </Typography>
                    <p className={classes.hours}>
                        <AccessTimeIcon className={classes.linkIcon} />
                        <I18n t="timeOpen" />
                    </p>

                    <Typography component="h2" className={`${classes.heading} ${classes.spaced}`}>
                        <I18n t="followUs" />
                    </Typography>
                    <div className={classes.social}>
                        <IconButton
                            href={FACEBOOK_URL}
                            aria-label="Facebook"
                            className={classes.socialButton}
                            {...externalLinkProps}
                        >
                            <FacebookIcon />
                        </IconButton>
                        <IconButton
                            href={PHONE_HREF}
                            aria-label={PHONE}
                            className={classes.socialButton}
                        >
                            <PhoneIcon />
                        </IconButton>
                        <IconButton
                            href={`mailto:${EMAIL}`}
                            aria-label={EMAIL}
                            className={classes.socialButton}
                        >
                            <EmailIcon />
                        </IconButton>
                    </div>
                </Grid>
            </Grid>

            <div className={classes.bottom}>
                <Typography variant="body2">
                    ©
                    {' '}
                    {new Date().getFullYear()}
                    {' '}
                    Pikounis.
                    {' '}
                    <I18n t="allRightsReserved" />
                </Typography>
            </div>
        </Container>
    </footer>
);

export default withStyles(styles)(Footer);
