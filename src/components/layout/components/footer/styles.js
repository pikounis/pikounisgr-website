import { alpha } from '@mui/material/styles';

// Same deep blue as the contact page banner, so the site feels like one piece.
const NAVY = '#00335e';

const styles = (theme) => {
    const { white } = theme.palette.common;
    const muted = alpha(white, 0.72);

    return {
        footer: {
            backgroundColor: NAVY,
            backgroundImage: `linear-gradient(180deg, ${NAVY} 0%, #00223f 100%)`,
            color: white,
            paddingTop: theme.spacing(7),
            [theme.breakpoints.down('sm')]: { paddingTop: theme.spacing(5) },
        },
        grid: {
            // MUI v5+ Grid containers aren't width: 100% by default.
            width: '100%',
            paddingBottom: theme.spacing(5),
        },
        logo: {
            display: 'block',
            width: 150,
            borderRadius: 10,
            marginBottom: theme.spacing(2),
        },
        tagline: {
            color: muted,
            maxWidth: 280,
            lineHeight: 1.6,
        },
        heading: {
            marginBottom: theme.spacing(2),
            fontSize: '0.8125rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: alpha(white, 0.55),
        },
        spaced: {
            marginTop: theme.spacing(4),
        },
        list: {
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(1.75),
        },
        link: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: theme.spacing(1.5),
            color: white,
            fontSize: '1rem',
            textDecoration: 'none',
            transition: 'color 150ms ease',
            '&:hover, &:focus-visible': {
                color: '#7cc8ff',
            },
        },
        linkIcon: {
            fontSize: '1.25rem',
            color: '#7cc8ff',
            flexShrink: 0,
        },
        hours: {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(1.5),
            margin: 0,
            fontSize: '1rem',
            lineHeight: 1.5,
        },
        social: {
            display: 'flex',
            gap: theme.spacing(1.5),
        },
        socialButton: {
            color: white,
            backgroundColor: alpha(white, 0.08),
            border: `1px solid ${alpha(white, 0.15)}`,
            transition: 'background-color 150ms ease, transform 150ms ease',
            '&:hover, &:focus-visible': {
                backgroundColor: theme.palette.primary.main,
                transform: 'translateY(-2px)',
            },
        },
        bottom: {
            borderTop: `1px solid ${alpha(white, 0.12)}`,
            padding: theme.spacing(2.5, 0),
            color: alpha(white, 0.55),
            textAlign: 'center',
        },
    };
};

export default styles;
