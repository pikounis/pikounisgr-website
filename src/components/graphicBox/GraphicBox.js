import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

const GraphicBox = ({
    rtl,
    graphic,
    paperProps,
    gridProps,
    children,
}) => {
    const theme = useTheme();
    // Same as v4's isWidthDown('sm', width), which included `sm` itself.
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return isMobile ? (
        <div>
            <Paper {...paperProps}>
                { children }
            </Paper>
            { graphic }
        </div>
    ) : (
        <Grid
            container
            direction={rtl ? 'row-reverse' : 'row'}
            {...gridProps}
        >
            <Grid size={{ md: 8 }} {...gridProps}>
                <Paper {...paperProps}>
                    { children }
                </Paper>
            </Grid>
            <Grid size={{ md: 4 }} {...gridProps}>
                { graphic }
            </Grid>
        </Grid>
    );
};

export default GraphicBox;
