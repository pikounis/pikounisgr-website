import { alpha } from '@mui/material/styles';

const styles = (theme) => {
    const { primary } = theme.palette;
    const border = `1px solid ${alpha(theme.palette.common.black, 0.08)}`;

    return {
        page: {
            // Leave room for the navigation, which is overlaid at the top of every page.
            // (Padding, not margin: a margin here would collapse and move the navigation too.)
            paddingTop: theme.spacing(8),
        },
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
        heroTitle: {
            fontWeight: 500,
            letterSpacing: '0.02em',
            [theme.breakpoints.down('sm')]: { fontSize: '2.25rem' },
        },
        heroText: {
            marginTop: theme.spacing(1.5),
            maxWidth: 560,
            fontSize: '1.125rem',
            opacity: 0.9,
        },
        content: {
            // Pull the cards up so they overlap the bottom of the banner.
            marginTop: theme.spacing(-8),
            paddingBottom: theme.spacing(8),
            position: 'relative',
        },
        cardList: {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(2),
            height: '100%',
        },
        card: {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(2),
            flex: 1,
            padding: theme.spacing(2.5, 3),
            borderRadius: 16,
            border,
            color: 'inherit',
            textDecoration: 'none',
            boxShadow: `0 4px 16px ${alpha(theme.palette.common.black, 0.06)}`,
            transition: 'transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease',
        },
        cardLink: {
            '&:hover, &:focus-visible': {
                transform: 'translateY(-2px)',
                borderColor: alpha(primary.main, 0.5),
                boxShadow: `0 8px 24px ${alpha(primary.main, 0.18)}`,
            },
        },
        iconCircle: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            width: 48,
            height: 48,
            borderRadius: '50%',
            color: primary.main,
            backgroundColor: alpha(primary.main, 0.1),
        },
        cardLabel: {
            display: 'block',
            lineHeight: 1.6,
            color: theme.palette.text.secondary,
        },
        cardValue: {
            fontSize: '1.0625rem',
            fontWeight: 500,
        },
        mapCard: {
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: 16,
            border,
            boxShadow: `0 4px 16px ${alpha(theme.palette.common.black, 0.06)}`,
        },
        mapLink: {
            display: 'block',
            height: 300,
            overflow: 'hidden',
            [theme.breakpoints.down('sm')]: { height: 220 },
            '&:hover img, &:focus-visible img': { transform: 'scale(1.03)' },
        },
        mapImage: {
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 300ms ease',
        },
        directions: {
            padding: theme.spacing(2.5, 3, 3),
            borderTop: border,
        },
        directionsTitle: {
            marginBottom: theme.spacing(1.5),
            fontSize: '1rem',
            fontWeight: 600,
        },
        mapButtons: {
            display: 'flex',
            flexWrap: 'wrap',
            gap: theme.spacing(1.5),
        },
        mapButton: {
            borderRadius: 999,
            textTransform: 'none',
            color: theme.palette.text.primary,
            borderColor: alpha(theme.palette.common.black, 0.15),
            padding: theme.spacing(0.75, 2),
            '&:hover': {
                borderColor: primary.main,
                backgroundColor: alpha(primary.main, 0.06),
            },
        },
        mapLogo: {
            width: 22,
            height: 22,
            borderRadius: 5,
        },
    };
};

export default styles;
