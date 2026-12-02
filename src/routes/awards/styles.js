import { alpha } from '@mui/material/styles';

const styles = (theme) => {
    const { primary } = theme.palette;
    const border = `1px solid ${alpha(theme.palette.common.black, 0.08)}`;

    return {
        page: {
            // Leave room for the navigation, which is overlaid at the top of every page.
            paddingTop: theme.spacing(8),
        },
        content: {
            // Pull the first section up so it overlaps the bottom of the banner.
            marginTop: theme.spacing(-8),
            paddingBottom: theme.spacing(8),
            position: 'relative',
        },
        section: {
            padding: theme.spacing(4),
            marginBottom: theme.spacing(4),
            borderRadius: 20,
            border,
            backgroundColor: theme.palette.common.white,
            boxShadow: `0 4px 16px ${alpha(theme.palette.common.black, 0.06)}`,
            [theme.breakpoints.down('sm')]: {
                padding: theme.spacing(2.5, 2),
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
        },
        card: {
            // Reset the native button look; the whole card opens the enlarged image.
            all: 'unset',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            height: '100%',
            cursor: 'pointer',
            overflow: 'hidden',
            borderRadius: 16,
            border,
            backgroundColor: theme.palette.common.white,
            transition: 'transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease',
            '&:hover, &:focus-visible': {
                transform: 'translateY(-3px)',
                borderColor: alpha(primary.main, 0.5),
                boxShadow: `0 10px 28px ${alpha(primary.main, 0.18)}`,
            },
            '&:focus-visible': {
                outline: `2px solid ${primary.main}`,
                outlineOffset: 2,
            },
            '&:hover img, &:focus-visible img': { transform: 'scale(1.04)' },
            '&:hover .zoom-badge, &:focus-visible .zoom-badge': { opacity: 1 },
        },
        thumb: {
            position: 'relative',
            display: 'block',
            aspectRatio: '4 / 3',
            overflow: 'hidden',
            backgroundColor: '#eef2f6',
        },
        thumbImage: {
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 300ms ease',
        },
        zoomBadge: {
            position: 'absolute',
            right: theme.spacing(1.5),
            bottom: theme.spacing(1.5),
            display: 'inline-flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            padding: theme.spacing(0.5, 1.25),
            borderRadius: 999,
            fontSize: '0.8125rem',
            color: theme.palette.common.white,
            backgroundColor: alpha('#00223f', 0.75),
            opacity: 0,
            transition: 'opacity 150ms ease',
            // Touch screens have no hover, so always show the hint there.
            '@media (hover: none)': { opacity: 1 },
        },
        caption: {
            display: 'block',
            padding: theme.spacing(2, 2.5, 2.5),
        },
        cardTitle: {
            fontSize: '1.0625rem',
            fontWeight: 600,
            lineHeight: 1.35,
        },
        cardText: {
            marginTop: theme.spacing(0.5),
            fontSize: '0.9375rem',
            color: theme.palette.text.secondary,
        },
        dialogPaper: {
            borderRadius: 16,
            margin: theme.spacing(2),
            maxHeight: `calc(100% - ${theme.spacing(4)})`,
        },
        dialogHeader: {
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: theme.spacing(2),
            padding: theme.spacing(2, 2, 2, 3),
            borderBottom: border,
        },
        dialogBody: {
            overflow: 'auto',
            backgroundColor: '#eef2f6',
        },
        dialogImage: {
            display: 'block',
            maxWidth: '100%',
            margin: '0 auto',
        },
    };
};

export default styles;
