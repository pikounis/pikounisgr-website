import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
    // MUI v4 breakpoint values (v5+ changed them).
    breakpoints: {
        values: {
            xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920,
        },
    },
    palette: {
        mode: 'dark',
    },
});

export default darkTheme;
