import { alpha } from '@mui/material/styles';

const NAVY = '#00335e';

const styles = (theme) => {
    const { primary, common, text } = theme.palette;
    // Full navigation from lg (1280px) up; logo + call + menu button below that.
    const desktop = theme.breakpoints.up('lg');
    const mobile = theme.breakpoints.down('lg');

    return {
        bar: {
            color: text.primary,
            backgroundColor: alpha(common.white, 0.85),
            backdropFilter: 'saturate(180%) blur(12px)',
            borderBottom: `1px solid ${alpha(common.black, 0.06)}`,
            transition: 'box-shadow 200ms ease, background-color 200ms ease',
        },
        scrolled: {
            backgroundColor: alpha(common.white, 0.95),
            boxShadow: `0 6px 20px ${alpha(common.black, 0.08)}`,
        },
        toolbar: {
            width: '100%',
            maxWidth: 1232,
            margin: '0 auto',
            minHeight: 72,
            gap: theme.spacing(2),
            [theme.breakpoints.down('sm')]: { minHeight: 64 },
        },
        brand: {
            display: 'flex',
            alignItems: 'center',
            marginRight: 'auto',
        },
        logo: {
            display: 'block',
            height: 46,
            borderRadius: 6,
            [theme.breakpoints.down('sm')]: { height: 40 },
        },
        desktopNav: {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            [mobile]: { display: 'none' },
        },
        link: {
            position: 'relative',
            padding: theme.spacing(1, 1.75),
            borderRadius: 999,
            fontSize: '0.9375rem',
            fontWeight: 500,
            color: text.secondary,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            transition: 'color 150ms ease, background-color 150ms ease',
            '&:hover': {
                color: text.primary,
                backgroundColor: alpha(common.black, 0.04),
            },
            '&:focus-visible': {
                outline: `2px solid ${primary.main}`,
                outlineOffset: 2,
            },
        },
        active: {
            color: `${NAVY} !important`,
            backgroundColor: `${alpha(primary.main, 0.1)} !important`,
        },
        callButton: {
            marginLeft: theme.spacing(1),
            borderRadius: 999,
            padding: theme.spacing(1, 2.25),
            textTransform: 'none',
            fontSize: '0.9375rem',
            whiteSpace: 'nowrap',
            color: common.white,
            backgroundColor: NAVY,
            '&:hover': { backgroundColor: '#004a87' },
            [mobile]: { display: 'none' },
        },
        mobileActions: {
            display: 'flex',
            gap: theme.spacing(1),
            [desktop]: { display: 'none' },
        },
        iconButton: {
            color: NAVY,
            backgroundColor: alpha(primary.main, 0.08),
            '&:hover': { backgroundColor: alpha(primary.main, 0.16) },
        },
        drawer: {
            width: 300,
            maxWidth: '85vw',
            padding: theme.spacing(2),
            display: 'flex',
            flexDirection: 'column',
        },
        drawerHeader: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: theme.spacing(3),
        },
        drawerNav: {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
        },
        drawerLink: {
            padding: theme.spacing(1.5, 2),
            borderRadius: 12,
            fontSize: '1.0625rem',
            fontWeight: 500,
            color: text.primary,
            textDecoration: 'none',
            '&:hover': { backgroundColor: alpha(common.black, 0.04) },
        },
        drawerCall: {
            marginTop: 'auto',
            borderRadius: 999,
            padding: theme.spacing(1.25),
            textTransform: 'none',
            fontSize: '1rem',
            color: common.white,
            backgroundColor: NAVY,
            '&:hover': { backgroundColor: '#004a87' },
        },
    };
};

export default styles;
