import { alpha } from '@mui/material/styles';

const styles = (theme) => {
    const { primary, common } = theme.palette;
    const border = `1px solid ${alpha(common.black, 0.08)}`;
    const shadow = `0 4px 16px ${alpha(common.black, 0.06)}`;

    return {
        page: {
            // Leave room for the navigation, which is overlaid at the top of every page.
            paddingTop: theme.spacing(8),
        },
        content: {
            // Pull the first block up so it overlaps the bottom of the banner.
            marginTop: theme.spacing(-8),
            paddingBottom: theme.spacing(8),
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(4),
        },
        feature: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            alignItems: 'stretch',
            overflow: 'hidden',
            borderRadius: 20,
            border,
            backgroundColor: common.white,
            boxShadow: shadow,
            [theme.breakpoints.down('md')]: {
                gridTemplateColumns: '1fr',
            },
        },
        // Every other block puts the picture on the right (desktop only).
        reverse: {
            [theme.breakpoints.up('md')]: {
                '& > :first-of-type': { order: 2 },
            },
        },
        media: {
            minHeight: 320,
            overflow: 'hidden',
            [theme.breakpoints.down('md')]: { minHeight: 240 },
        },
        photo: {
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
        },
        badgeMedia: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: theme.spacing(4),
            background: `radial-gradient(circle, ${alpha('#f5c542', 0.18)} 0%, #f3f6f9 70%)`,
        },
        badgeImage: {
            width: '60%',
            maxWidth: 240,
            filter: `drop-shadow(0 10px 20px ${alpha(common.black, 0.18)})`,
        },
        body: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: theme.spacing(5, 6),
            [theme.breakpoints.down('sm')]: { padding: theme.spacing(3) },
        },
        iconCircle: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 48,
            height: 48,
            marginBottom: theme.spacing(2),
            borderRadius: '50%',
            color: primary.main,
            backgroundColor: alpha(primary.main, 0.1),
        },
        featureTitle: {
            marginBottom: theme.spacing(1.5),
            fontSize: '1.75rem',
            fontWeight: 500,
            [theme.breakpoints.down('sm')]: { fontSize: '1.5rem' },
        },
        featureText: {
            fontSize: '1.0625rem',
            lineHeight: 1.7,
            color: theme.palette.text.secondary,
        },
        cta: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: theme.spacing(3),
            padding: theme.spacing(4, 5),
            borderRadius: 20,
            color: common.white,
            background: 'linear-gradient(135deg, #00335e 0%, #005a9e 100%)',
            boxShadow: shadow,
            [theme.breakpoints.down('sm')]: { padding: theme.spacing(3) },
        },
        ctaTitle: {
            fontWeight: 500,
        },
        ctaText: {
            marginTop: theme.spacing(0.75),
            maxWidth: 520,
            opacity: 0.85,
        },
        ctaButtons: {
            display: 'flex',
            flexWrap: 'wrap',
            gap: theme.spacing(1.5),
        },
        ctaPrimary: {
            borderRadius: 999,
            textTransform: 'none',
            fontSize: '1rem',
            padding: theme.spacing(1, 3),
            color: '#00335e',
            backgroundColor: common.white,
            boxShadow: 'none',
            '&:hover': { backgroundColor: '#e3f2ff', boxShadow: 'none' },
        },
        ctaSecondary: {
            borderRadius: 999,
            textTransform: 'none',
            fontSize: '1rem',
            padding: theme.spacing(1, 3),
            color: common.white,
            borderColor: alpha(common.white, 0.5),
            '&:hover': { borderColor: common.white, backgroundColor: alpha(common.white, 0.08) },
        },
    };
};

export default styles;
