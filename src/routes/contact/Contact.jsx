import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import heroImage from 'assets/fishbg.jpg';
import mapImage from 'assets/maps/map.png';
import googleMapsLogo from 'assets/maps/gmaps.png';
import appleMapsLogo from 'assets/maps/apple_maps.png';
import wazeLogo from 'assets/maps/waze.png';
import styles from './styles';

const GOOGLE_MAPS_URL = 'https://goo.gl/maps/ESZbueKX27zMqM3Q8';

const APPLE_MAPS_URL = `https://maps.apple.com/?${new URLSearchParams({
    address: 'Dionysou 70, 145 63 Kifissia, Greece',
    ll: '38.084063,23.816829',
    q: 'Dionysou 70',
    _ext: 'EiYpNz5JYS8KQ0AxwoNdtaXPN0A5tRNvvVULQ0BBjFq0qZHSN0BQBA==',
    t: 'm',
})}`;

const WAZE_URL = 'https://waze.com/ul/hswbbtuyzw';

const details = [
    {
        icon: PhoneIcon,
        label: 'phone',
        value: '+30 210 8011 311',
        href: 'tel:+302108011311',
    },
    {
        icon: EmailIcon,
        label: 'email',
        value: 'info@pikounis.gr',
        href: 'mailto:info@pikounis.gr',
    },
    {
        icon: LocationOnIcon,
        label: 'addressLabel',
        value: <I18n t="address" />,
        href: GOOGLE_MAPS_URL,
        external: true,
    },
    {
        icon: AccessTimeIcon,
        label: 'openingHours',
        value: <I18n t="timeOpen" />,
    },
];

const mapApps = [
    { name: 'Google Maps', logo: googleMapsLogo, href: GOOGLE_MAPS_URL },
    { name: 'Apple Maps', logo: appleMapsLogo, href: APPLE_MAPS_URL },
    { name: 'Waze', logo: wazeLogo, href: WAZE_URL },
];

const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' };

const DetailCard = ({
    classes, icon: Icon, label, value, href, external,
}) => {
    const linkProps = href
        ? { component: 'a', href, ...(external ? externalLinkProps : {}) }
        : {};

    return (
        <Paper
            elevation={0}
            className={`${classes.card} ${href ? classes.cardLink : ''}`}
            {...linkProps}
        >
            <span className={classes.iconCircle}>
                <Icon />
            </span>
            <div>
                <Typography variant="overline" className={classes.cardLabel}>
                    <I18n t={label} />
                </Typography>
                <Typography className={classes.cardValue}>{value}</Typography>
            </div>
        </Paper>
    );
};

const Contact = ({ classes }) => (
    <div className={classes.page}>
        <header
            className={classes.hero}
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <Typography variant="h3" component="h1" className={classes.heroTitle}>
                <I18n t="contact" />
            </Typography>
            <Typography className={classes.heroText}>
                <I18n t="contactIntro" />
            </Typography>
        </header>

        <Container maxWidth="lg" className={classes.content}>
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 5 }}>
                    <div className={classes.cardList}>
                        {details.map((detail) => (
                            <DetailCard key={detail.label} classes={classes} {...detail} />
                        ))}
                    </div>
                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>
                    <Paper elevation={0} className={classes.mapCard}>
                        <a
                            href={GOOGLE_MAPS_URL}
                            className={classes.mapLink}
                            {...externalLinkProps}
                        >
                            <img
                                src={mapImage}
                                alt="Map: Pikounis, Dionysou 70, Kifisia"
                                className={classes.mapImage}
                            />
                        </a>
                        <div className={classes.directions}>
                            <Typography
                                variant="h6"
                                component="h2"
                                className={classes.directionsTitle}
                            >
                                <I18n t="directions" />
                            </Typography>
                            <div className={classes.mapButtons}>
                                {mapApps.map(({ name, logo, href }) => (
                                    <Button
                                        key={name}
                                        variant="outlined"
                                        href={href}
                                        className={classes.mapButton}
                                        startIcon={(
                                            <img src={logo} alt="" className={classes.mapLogo} />
                                        )}
                                        {...externalLinkProps}
                                    >
                                        {name}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    </div>
);

export default withStyles(styles)(Contact);
