import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import SailingIcon from '@mui/icons-material/Sailing';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedIcon from '@mui/icons-material/Verified';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import PageHero from 'components/pageHero';
import heroImage from 'assets/yacht.jpg';
import provisioning from 'assets/yachtSupplies/photo01.jpg';
import delivery from 'assets/yachtSupplies/van_yacht.jpg';
import qualityBadge from 'assets/yachtSupplies/quality_guarantee.png';
import styles from './styles';

// `badge` images are shown whole on a soft background instead of filling the frame.
const features = [
    { id: 'ys1', icon: SailingIcon, img: provisioning },
    { id: 'ys2', icon: LocalShippingIcon, img: delivery },
    {
        id: 'ys3', icon: VerifiedIcon, img: qualityBadge, badge: true,
    },
];

const YachtSupplies = ({ classes }) => (
    <div className={classes.page}>
        <PageHero title="yachtSupplies" intro="yachtIntro" image={heroImage} />

        <Container maxWidth="lg" className={classes.content}>
            {features.map(({
                id, icon: Icon, img, badge,
            }, index) => (
                <section
                    key={id}
                    className={`${classes.feature} ${index % 2 ? classes.reverse : ''}`}
                >
                    <div className={`${classes.media} ${badge ? classes.badgeMedia : ''}`}>
                        <img
                            src={img}
                            alt=""
                            loading={index ? 'lazy' : 'eager'}
                            className={badge ? classes.badgeImage : classes.photo}
                        />
                    </div>
                    <div className={classes.body}>
                        <span className={classes.iconCircle}>
                            <Icon />
                        </span>
                        <Typography variant="h4" component="h2" className={classes.featureTitle}>
                            <I18n t={`${id}Title`} />
                        </Typography>
                        <Typography className={classes.featureText}>
                            <I18n t={id} />
                        </Typography>
                    </div>
                </section>
            ))}

            <section className={classes.cta}>
                <div>
                    <Typography variant="h5" component="h2" className={classes.ctaTitle}>
                        <I18n t="orderTitle" />
                    </Typography>
                    <Typography className={classes.ctaText}>
                        <I18n t="orderText" />
                    </Typography>
                </div>
                <div className={classes.ctaButtons}>
                    <Button
                        variant="contained"
                        href="tel:+302108011311"
                        startIcon={<PhoneIcon />}
                        className={classes.ctaPrimary}
                    >
                        <I18n t="callUs" />
                    </Button>
                    <Button
                        variant="outlined"
                        href="mailto:info@pikounis.gr"
                        startIcon={<EmailIcon />}
                        className={classes.ctaSecondary}
                    >
                        <I18n t="emailUs" />
                    </Button>
                </div>
            </section>
        </Container>
    </div>
);

export default withStyles(styles)(YachtSupplies);
