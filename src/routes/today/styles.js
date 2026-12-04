import { alpha } from '@mui/material/styles';

// Same navy as the call button in the navigation bar
const NAVY = '#00335e';

const styles = (theme) => {
    const { primary, common } = theme.palette;
    const border = `1px solid ${alpha(common.black, 0.08)}`;

    return {
        content: {
            // Pull the card up so it overlaps the bottom of the banner (like Awards).
            marginTop: theme.spacing(-8),
            paddingBottom: theme.spacing(8),
            position: 'relative',
        },
        section: {
            padding: theme.spacing(4),
            borderRadius: 20,
            border,
            backgroundColor: common.white,
            boxShadow: `0 4px 16px ${alpha(common.black, 0.06)}`,
            [theme.breakpoints.down('sm')]: {
                padding: theme.spacing(2.5, 1.5),
                borderRadius: 16,
            },
        },
        sectionHeader: {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(1.5),
            marginBottom: theme.spacing(3),
        },
        sectionIcon: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            borderRadius: '50%',
            color: primary.main,
            backgroundColor: alpha(primary.main, 0.1),
        },
        sectionTitle: {
            fontSize: '1.75rem',
            fontWeight: 500,
            [theme.breakpoints.down('sm')]: { fontSize: '1.4rem' },
        },
        list: {
            listStyle: 'none',
            margin: 0,
            padding: 0,
        },
        card: {
            margin: 0,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: 16,
            border,
            backgroundColor: common.white,
            transition: 'transform 150ms ease, box-shadow 150ms ease',
            '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: `0 10px 28px ${alpha(primary.main, 0.18)}`,
            },
            '&:hover img': { transform: 'scale(1.04)' },
        },
        thumb: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            aspectRatio: '4 / 3',
            overflow: 'hidden',
            // Same white as the photos' backgrounds
            backgroundColor: common.white,
            borderBottom: border,
        },
        img: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 300ms ease',
        },
        placeholder: {
            fontSize: 48,
            color: alpha(primary.main, 0.3),
        },
        name: {
            padding: theme.spacing(1.25, 1.5),
            textAlign: 'center',
            fontWeight: 600,
            fontSize: '1rem',
            lineHeight: 1.3,
            color: NAVY,
            [theme.breakpoints.down('sm')]: {
                fontSize: '0.9375rem',
                padding: theme.spacing(1),
            },
        },
        skeleton: {
            width: '100%',
            height: 'auto',
            aspectRatio: '1 / 1',
            borderRadius: 16,
        },
        message: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: theme.spacing(1),
            color: theme.palette.text.secondary,
        },
        retry: {
            textTransform: 'none',
        },
        cta: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: theme.spacing(2),
            marginTop: theme.spacing(4),
            paddingTop: theme.spacing(3),
            borderTop: border,
        },
        ctaText: {
            color: theme.palette.text.secondary,
        },
        callButton: {
            borderRadius: 999,
            padding: theme.spacing(1, 2.5),
            textTransform: 'none',
            fontSize: '0.9375rem',
            color: common.white,
            backgroundColor: NAVY,
            '&:hover': { backgroundColor: '#004a87' },
            [theme.breakpoints.down('sm')]: { width: '100%' },
        },
    };
};

export default styles;
