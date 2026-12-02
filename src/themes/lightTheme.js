import { createTheme } from '@mui/material/styles';

const breakpointValues = {
    xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920,
};

const lightTheme = createTheme({
    // MUI v4 breakpoint values (v5+ changed them), so layouts and the mobile switch stay the same.
    breakpoints: { values: breakpointValues },
    components: {
        // v4 tabs were at least 160px wide from `sm` up (v5+: 90px).
        MuiTab: {
            styleOverrides: {
                root: { [`@media (min-width:${breakpointValues.sm}px)`]: { minWidth: 160 } },
            },
        },
    },
    palette: {
        mode: 'light',
        // Keep MUI v4's default page background (v5+ defaults to #fff).
        background: { default: '#fafafa' },
        primary: {
            // main: '#72BDF4',
            main: '#0096ff',
            light: '#7986cb',
            dark: '#303f9f',
            contrastText: '#000000',
        },
        secondary: {
            // main: '#72BDF4',
            main: '#0096ff',
            light: '#7986cb',
            dark: '#303f9f',
            contrastText: '#ffffff',
        },
    },
});

export default lightTheme;
