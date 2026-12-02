import { alpha } from '@mui/material/styles';

const styles = (theme) => ({
    hero: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 320,
        padding: theme.spacing(10, 3, 12),
        textAlign: 'center',
        color: theme.palette.common.white,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        // Darken the photo so the white text stays readable.
        '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(${alpha('#002a4d', 0.55)}, ${alpha('#00335e', 0.8)})`,
        },
        '& > *': { position: 'relative' },
        [theme.breakpoints.down('sm')]: {
            minHeight: 240,
            padding: theme.spacing(7, 2, 10),
        },
    },
    title: {
        fontWeight: 500,
        letterSpacing: '0.02em',
        [theme.breakpoints.down('sm')]: { fontSize: '2.25rem' },
    },
    intro: {
        marginTop: theme.spacing(1.5),
        maxWidth: 560,
        fontSize: '1.125rem',
        opacity: 0.9,
    },
});

export default styles;
