import { alpha } from '@mui/material/styles';
import { keyframes } from 'tss-react';

const fadeIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

const styles = (theme) => {
    const { primary, common } = theme.palette;

    return {
        page: {
            // Leave room for the navigation, which is overlaid at the top of every page.
            paddingTop: theme.spacing(8),
        },
        content: {
            // Pull the photos up so they overlap the bottom of the banner.
            marginTop: theme.spacing(-8),
            paddingBottom: theme.spacing(8),
            position: 'relative',
        },
        panel: {
            padding: theme.spacing(2),
            borderRadius: 20,
            border: `1px solid ${alpha(common.black, 0.08)}`,
            backgroundColor: common.white,
            boxShadow: `0 4px 16px ${alpha(common.black, 0.06)}`,
            [theme.breakpoints.down('sm')]: { padding: theme.spacing(1), borderRadius: 16 },
        },
        // Masonry layout: photos keep their own shape and flow down three columns.
        masonry: {
            listStyle: 'none',
            margin: 0,
            padding: 0,
            columnCount: 3,
            columnGap: theme.spacing(2),
            [theme.breakpoints.down('md')]: { columnCount: 2 },
            [theme.breakpoints.down('sm')]: { columnGap: theme.spacing(1) },
        },
        tile: {
            breakInside: 'avoid',
            marginBottom: theme.spacing(2),
            [theme.breakpoints.down('sm')]: { marginBottom: theme.spacing(1) },
        },
        tileButton: {
            all: 'unset',
            display: 'block',
            width: '100%',
            overflow: 'hidden',
            borderRadius: 12,
            cursor: 'zoom-in',
            backgroundColor: '#eef2f6',
            '&:hover img, &:focus-visible img': {
                transform: 'scale(1.04)',
                filter: 'brightness(1.05)',
            },
            '&:focus-visible': {
                outline: `3px solid ${primary.main}`,
                outlineOffset: 2,
            },
        },
        tileImage: {
            display: 'block',
            width: '100%',
            height: 'auto',
            transition: 'transform 300ms ease, filter 300ms ease',
        },
        viewer: {
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: alpha('#000d18', 0.96),
            color: common.white,
        },
        viewerBar: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: theme.spacing(1, 1, 1, 3),
        },
        counter: {
            fontSize: '0.9375rem',
            letterSpacing: '0.05em',
            opacity: 0.75,
        },
        stage: {
            flex: 1,
            minHeight: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: theme.spacing(2),
            padding: theme.spacing(0, 2, 3),
            [theme.breakpoints.down('sm')]: { gap: 0, padding: theme.spacing(0, 0.5, 2) },
        },
        viewerImage: {
            display: 'block',
            minWidth: 0,
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            borderRadius: 8,
            animation: `${fadeIn} 200ms ease`,
        },
        viewerButton: {
            color: common.white,
            backgroundColor: alpha(common.white, 0.08),
            '&:hover': { backgroundColor: alpha(common.white, 0.18) },
        },
        navButton: {
            flexShrink: 0,
            [theme.breakpoints.down('sm')]: {
                padding: theme.spacing(0.5),
            },
        },
    };
};

export default styles;
