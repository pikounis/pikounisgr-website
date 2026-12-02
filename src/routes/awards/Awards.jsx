/* eslint-disable */

import styles from './styles';
import { withStyles } from 'libraries/styles';
import MediaCard from './components/mediaCard';
import Typography from '@mui/material/Typography';
import I18n from '../../components/I18n/I18n';
import Container from '@mui/material/Container';

const Awards = ({ classes }) => (
    <Container>
        <div className={classes.spacer}/>
        <Typography
            variant={'h3'}
            className={classes.title}
        >
            <I18n t="awards" />
        </Typography>
        <MediaCard/>
        <div className={classes.spacer}/>
    </Container>

);

export default withStyles(styles)(Awards);
