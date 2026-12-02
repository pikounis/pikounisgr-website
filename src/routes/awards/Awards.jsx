import { useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import PageHero from 'components/pageHero';
import cert1 from 'assets/awards/cert1.jpg';
import cert2 from 'assets/awards/cert2.jpg';
import cert3 from 'assets/awards/cert3.jpg';
import press1 from 'assets/news/realtaste2.jpg';
import press2 from 'assets/news/efimerida2.jpg';
import press3 from 'assets/news/mamalakis.jpg';
import styles from './styles';

// `position` picks which part of the image shows in the card thumbnail.
const sections = [
    {
        id: 'awards',
        title: 'awardsSection',
        icon: EmojiEventsIcon,
        items: [
            { id: 'cert1', img: cert1, position: 'center' },
            { id: 'cert2', img: cert2, position: 'center 30%' },
            { id: 'cert3', img: cert3, position: 'top' },
        ],
    },
    {
        id: 'press',
        title: 'pressSection',
        icon: NewspaperIcon,
        items: [
            { id: 'press1', img: press1, position: 'top' },
            { id: 'press2', img: press2, position: 'top' },
            { id: 'press3', img: press3, position: 'top' },
        ],
    },
];

const ItemCard = ({ classes, item, onOpen }) => (
    <button type="button" className={classes.card} onClick={() => onOpen(item)}>
        <span className={classes.thumb}>
            <img
                src={item.img}
                alt=""
                loading="lazy"
                className={classes.thumbImage}
                style={{ objectPosition: item.position }}
            />
            <span className={`${classes.zoomBadge} zoom-badge`}>
                <ZoomInIcon fontSize="small" />
                <I18n t="tapToEnlarge" />
            </span>
        </span>
        <span className={classes.caption}>
            <Typography component="h3" className={classes.cardTitle}>
                <I18n t={`${item.id}Title`} />
            </Typography>
            <Typography className={classes.cardText}>
                <I18n t={`${item.id}Text`} />
            </Typography>
        </span>
    </button>
);

const Awards = ({ classes }) => {
    const [selected, setSelected] = useState(null);
    const close = () => setSelected(null);

    return (
        <div className={classes.page}>
            <PageHero title="awards" intro="awardsIntro" />

            <Container maxWidth="lg" className={classes.content}>
                {sections.map(({
                    id, title, icon: Icon, items,
                }) => (
                    <section key={id} className={classes.section}>
                        <div className={classes.sectionHeader}>
                            <span className={classes.sectionIcon}>
                                <Icon />
                            </span>
                            <Typography
                                variant="h4"
                                component="h2"
                                className={classes.sectionTitle}
                            >
                                <I18n t={title} />
                            </Typography>
                        </div>
                        <Grid container spacing={3}>
                            {items.map((item) => (
                                <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                                    <ItemCard classes={classes} item={item} onOpen={setSelected} />
                                </Grid>
                            ))}
                        </Grid>
                    </section>
                ))}
            </Container>

            <Dialog
                open={Boolean(selected)}
                onClose={close}
                maxWidth="lg"
                aria-labelledby="award-dialog-title"
                slotProps={{ paper: { className: classes.dialogPaper } }}
            >
                {selected && (
                    <>
                        <div className={classes.dialogHeader}>
                            <div>
                                <Typography id="award-dialog-title" className={classes.cardTitle}>
                                    <I18n t={`${selected.id}Title`} />
                                </Typography>
                                <Typography className={classes.cardText}>
                                    <I18n t={`${selected.id}Text`} />
                                </Typography>
                            </div>
                            <IconButton onClick={close} aria-label="Close" autoFocus>
                                <CloseIcon />
                            </IconButton>
                        </div>
                        <div className={classes.dialogBody}>
                            <img src={selected.img} alt="" className={classes.dialogImage} />
                        </div>
                    </>
                )}
            </Dialog>
        </div>
    );
};

export default withStyles(styles)(Awards);
