import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import PhoneIcon from '@mui/icons-material/Phone';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';
import HistoryIcon from '@mui/icons-material/History';
import SailingIcon from '@mui/icons-material/Sailing';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import heroPhoto from 'assets/gallery/15.jpg';
import ownerPhoto from 'assets/news/profile.jpg';
import yachtPhoto from 'assets/yacht.jpg';
import galleryPhoto from 'assets/gallery/26.jpg';
import awardsPhoto from 'assets/awards/cert2.jpg';
import shopPhoto from 'assets/gallery/22.jpg';
import styles from './styles';

// Google Maps listing for Pikounis, where the reviews are.
const GOOGLE_REVIEWS_URL = 'https://goo.gl/maps/LoCPQQCewioNfxKx8';

const stats = [
    { icon: HistoryIcon, title: 'statSince', text: 'statSinceText' },
    { icon: EmojiEventsIcon, title: 'statRating', text: 'statRatingText' },
    { icon: SailingIcon, title: 'statDelivery', text: 'statDeliveryText' },
];

const pages = [
    {
        to: '/yacht-supplies', title: 'yachtSupplies', text: 'exploreYacht', img: yachtPhoto,
    },
    {
        to: '/gallery', title: 'gallery', text: 'exploreGallery', img: galleryPhoto,
    },
    {
        to: '/awards', title: 'awards', text: 'exploreAwards', img: awardsPhoto,
    },
    {
        to: '/contact', title: 'contact', text: 'exploreContact', img: shopPhoto,
    },
];

const Home = ({ classes }) => (
    <div>
        <section className={classes.hero}>
            <Container maxWidth="lg" className={classes.heroInner}>
                <div className={classes.heroText}>
                    <Typography className={classes.eyebrow}>
                        <I18n t="heroEyebrow" />
                    </Typography>
                    <Typography variant="h2" component="h1" className={classes.heroTitle}>
                        <I18n t="heroTitle" />
                    </Typography>
                    <Typography className={classes.heroLead}>
                        <I18n t="heroText" />
                    </Typography>
                    <div className={classes.heroButtons}>
                        <Button
                            component={I18n.Link}
                            to="/gallery"
                            variant="contained"
                            endIcon={<ArrowForwardIcon />}
                            className={classes.primaryButton}
                            disableElevation
                        >
                            <I18n t="seeOurFish" />
                        </Button>
                        <Button
                            href="tel:+302108011311"
                            variant="outlined"
                            startIcon={<PhoneIcon />}
                            className={classes.secondaryButton}
                        >
                            +30 210 8011 311
                        </Button>
                    </div>
                </div>
                <div className={classes.heroMedia}>
                    <img src={heroPhoto} alt="" className={classes.heroPhoto} />
                    <a
                        href={GOOGLE_REVIEWS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={classes.ratingBadge}
                    >
                        <StarIcon className={classes.ratingIcon} />
                        <span>
                            <strong>4.6 / 5</strong>
                            <span>
                                <I18n t="googleRating" />
                            </span>
                        </span>
                    </a>
                </div>
            </Container>
        </section>

        <Container maxWidth="lg" className={classes.section}>
            <div className={classes.stats}>
                {stats.map(({ icon: Icon, title, text }) => (
                    <div key={title} className={classes.stat}>
                        <span className={classes.iconCircle}>
                            <Icon />
                        </span>
                        <div>
                            <Typography className={classes.statTitle}>
                                <I18n t={title} />
                            </Typography>
                            <Typography className={classes.statText}>
                                <I18n t={text} />
                            </Typography>
                        </div>
                    </div>
                ))}
            </div>

            <div className={classes.about}>
                <figure className={classes.ownerFigure}>
                    <img src={ownerPhoto} alt="" className={classes.ownerPhoto} />
                    <figcaption className={classes.ownerCaption}>
                        <I18n t="ownerName" />
                    </figcaption>
                </figure>
                <div>
                    <Typography variant="h4" component="h2" className={classes.sectionTitle}>
                        <I18n t="whoWeAre" />
                    </Typography>
                    <Typography className={classes.aboutText}>
                        <I18n t="theNamePikounis" />
                    </Typography>
                </div>
            </div>
        </Container>

        <Container maxWidth="lg" className={classes.exploreSection}>
            <Typography variant="h4" component="h2" className={classes.sectionTitle}>
                <I18n t="explore" />
            </Typography>
            <Grid container spacing={3}>
                {pages.map(({
                    to, title, text, img,
                }) => (
                    <Grid key={to} size={{ xs: 12, sm: 6, md: 3 }}>
                        <I18n.Link to={to} className={classes.card}>
                            <span className={classes.cardMedia}>
                                <img
                                    src={img}
                                    alt=""
                                    loading="lazy"
                                    className={classes.cardImage}
                                />
                            </span>
                            <span className={classes.cardBody}>
                                <span className={classes.cardTitle}>
                                    <I18n t={title} />
                                    <ArrowForwardIcon className={classes.cardArrow} />
                                </span>
                                <span className={classes.cardText}>
                                    <I18n t={text} />
                                </span>
                            </span>
                        </I18n.Link>
                    </Grid>
                ))}
            </Grid>
        </Container>
    </div>
);

export default withStyles(styles)(Home);
