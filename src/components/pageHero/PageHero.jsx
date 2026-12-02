import Typography from '@mui/material/Typography';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import defaultImage from 'assets/fishbg.jpg';
import styles from './styles';

// Photo banner with a title and an intro line, shared by the inner pages.
const PageHero = ({
    classes, title, intro, image = defaultImage,
}) => (
    <header className={classes.hero} style={{ backgroundImage: `url(${image})` }}>
        <Typography variant="h3" component="h1" className={classes.title}>
            <I18n t={title} />
        </Typography>
        {intro && (
            <Typography className={classes.intro}>
                <I18n t={intro} />
            </Typography>
        )}
    </header>
);

export default withStyles(styles)(PageHero);
