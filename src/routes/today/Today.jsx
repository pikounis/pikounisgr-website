import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import SetMealIcon from '@mui/icons-material/SetMeal';
import PhoneIcon from '@mui/icons-material/Phone';
import RefreshIcon from '@mui/icons-material/Refresh';
import { withStyles } from 'libraries/styles';
import I18n from 'components/I18n/I18n';
import PageHero from 'components/pageHero';
import { fetchTodaysFish, isClosedToday } from './fetchTodaysFish';
import styles from './styles';

const PHONE_HREF = 'tel:+302108011311';
const SKELETONS = 8;
const COLUMNS = { xs: 6, sm: 4, md: 3 };

// The fish in the shop today (one list, each once), each with its photo when
// the shop has one. Names are as the shop calls them, in Greek on both languages.
const Today = ({ classes }) => {
    // { status: 'loading' | 'ready' | 'error' | 'closed', fish }
    const [state, setState] = useState(() => ({
        status: isClosedToday() ? 'closed' : 'loading',
        fish: [],
    }));
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        // Closed on Sundays: nothing to fetch
        // (the initial state is already 'closed')
        if (isClosedToday()) return undefined;
        const controller = new AbortController();
        fetchTodaysFish({ signal: controller.signal })
            // Sunday may have started while the page was open
            .then((fish) => setState({ status: isClosedToday() ? 'closed' : 'ready', fish }))
            .catch((err) => {
                if (err.name === 'AbortError') return;
                console.error(err);
                setState({ status: 'error', fish: [] });
            });
        return () => controller.abort();
    }, [attempt]);

    const { status, fish } = state;

    const retry = () => {
        setState({ status: 'loading', fish: [] });
        setAttempt((n) => n + 1);
    };

    return (
        <div>
            <PageHero title="today" intro="todayIntro" />

            <Container maxWidth="lg" className={classes.content}>
                <section className={classes.section} aria-busy={status === 'loading'}>
                    <div className={classes.sectionHeader}>
                        <span className={classes.sectionIcon}>
                            <SetMealIcon />
                        </span>
                        <Typography variant="h4" component="h2" className={classes.sectionTitle}>
                            <I18n t="todayListTitle" />
                        </Typography>
                    </div>

                    {status === 'loading' && (
                        <Grid container spacing={2.5}>
                            {Array.from({ length: SKELETONS }, (_, i) => (
                                <Grid key={i} size={COLUMNS}>
                                    <Skeleton variant="rounded" className={classes.skeleton} />
                                </Grid>
                            ))}
                        </Grid>
                    )}

                    {status === 'error' && (
                        <div className={classes.message}>
                            <Typography color="error">
                                <I18n t="todayError" />
                            </Typography>
                            <Button
                                startIcon={<RefreshIcon />}
                                onClick={retry}
                                className={classes.retry}
                            >
                                <I18n t="retry" />
                            </Button>
                        </div>
                    )}

                    {status === 'closed' && (
                        <Typography className={classes.message}>
                            <I18n t="todayClosed" />
                        </Typography>
                    )}

                    {status === 'ready' && fish.length === 0 && (
                        <Typography className={classes.message}>
                            <I18n t="todayEmpty" />
                        </Typography>
                    )}

                    {status === 'ready' && fish.length > 0 && (
                        <Grid component="ul" container spacing={2.5} className={classes.list}>
                            {fish.map(({ name, photo }) => (
                                <Grid component="li" key={name} size={COLUMNS}>
                                    <figure className={classes.card}>
                                        <span className={classes.thumb}>
                                            {photo ? (
                                                <img
                                                    src={photo}
                                                    alt={name}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className={classes.img}
                                                />
                                            ) : (
                                                <SetMealIcon className={classes.placeholder} />
                                            )}
                                        </span>
                                        <figcaption className={classes.name} lang="el">
                                            {name}
                                        </figcaption>
                                    </figure>
                                </Grid>
                            ))}
                        </Grid>
                    )}

                    {status !== 'closed' && (
                        <div className={classes.cta}>
                            <Typography className={classes.ctaText}>
                                <I18n t="todayNote" />
                            </Typography>
                            <Button
                                href={PHONE_HREF}
                                variant="contained"
                                startIcon={<PhoneIcon />}
                                disableElevation
                                className={classes.callButton}
                            >
                                <I18n t="todayCall" />
                            </Button>
                        </div>
                    )}
                </section>
            </Container>
        </div>
    );
};

export default withStyles(styles)(Today);
