import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import Container from '@mui/material/Container';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import PageHero from 'components/pageHero';
import img3 from 'assets/gallery/03.jpg';
import img4 from 'assets/gallery/04.jpg';
import img5 from 'assets/gallery/05.jpg';
import img6 from 'assets/gallery/06.jpg';
import img7 from 'assets/gallery/07.jpg';
import img8 from 'assets/gallery/08.jpg';
import img9 from 'assets/gallery/09.jpg';
import img10 from 'assets/gallery/10.jpg';
import img11 from 'assets/gallery/11.jpg';
import img15 from 'assets/gallery/15.jpg';
import img16 from 'assets/gallery/16.jpg';
import img17 from 'assets/gallery/17.jpg';
import img18 from 'assets/gallery/18.jpg';
import img19 from 'assets/gallery/19.jpg';
import img20 from 'assets/gallery/20.jpg';
import img23 from 'assets/gallery/23.jpg';
import styles from './styles';

const photos = [
    img15, img5, img3, img4, img6, img7, img8, img9,
    img10, img11, img23, img16, img17, img20, img18, img19,
];

// Index `delta` photos away from `index`, wrapping around at either end.
const wrap = (index, delta) => (index + delta + photos.length) % photos.length;

const Gallery = ({ classes }) => {
    const location = useLocation();
    const t = (key, args) => I18n.getTranslation(location, key, args);
    const [current, setCurrent] = useState(null);
    const isOpen = current !== null;

    const close = () => setCurrent(null);
    const step = (delta) => setCurrent((i) => wrap(i, delta));

    // Left/right arrow keys move through the photos while the viewer is open.
    useEffect(() => {
        if (!isOpen) return undefined;
        const onKey = (event) => {
            if (event.key === 'ArrowLeft') setCurrent((i) => wrap(i, -1));
            if (event.key === 'ArrowRight') setCurrent((i) => wrap(i, 1));
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen]);

    const label = (index) => t('photoOf', { n: index + 1, total: photos.length });

    return (
        <div className={classes.page}>
            <PageHero title="gallery" intro="galleryIntro" />

            <Container maxWidth="lg" className={classes.content}>
                <div className={classes.panel}>
                    <ul className={classes.masonry}>
                        {photos.map((src, index) => (
                            <li key={src} className={classes.tile}>
                                <button
                                    type="button"
                                    className={classes.tileButton}
                                    onClick={() => setCurrent(index)}
                                    aria-label={label(index)}
                                >
                                    <img
                                        src={src}
                                        alt=""
                                        loading={index < 4 ? 'eager' : 'lazy'}
                                        className={classes.tileImage}
                                    />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>

            <Dialog
                open={isOpen}
                onClose={close}
                fullScreen
                aria-label={isOpen ? label(current) : undefined}
                slotProps={{ paper: { className: classes.viewer } }}
            >
                {isOpen && (
                    <>
                        <div className={classes.viewerBar}>
                            <span className={classes.counter}>
                                {current + 1}
                                {' / '}
                                {photos.length}
                            </span>
                            <IconButton
                                onClick={close}
                                aria-label={t('close')}
                                className={classes.viewerButton}
                                autoFocus
                            >
                                <CloseIcon />
                            </IconButton>
                        </div>
                        <div className={classes.stage}>
                            <IconButton
                                onClick={() => step(-1)}
                                aria-label={t('previous')}
                                className={`${classes.viewerButton} ${classes.navButton}`}
                            >
                                <ChevronLeftIcon fontSize="large" />
                            </IconButton>
                            <img
                                key={current}
                                src={photos[current]}
                                alt={label(current)}
                                className={classes.viewerImage}
                            />
                            <IconButton
                                onClick={() => step(1)}
                                aria-label={t('next')}
                                className={`${classes.viewerButton} ${classes.navButton}`}
                            >
                                <ChevronRightIcon fontSize="large" />
                            </IconButton>
                        </div>
                    </>
                )}
            </Dialog>
        </div>
    );
};

export default withStyles(styles)(Gallery);
