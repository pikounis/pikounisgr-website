/* eslint-disable */

import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { withStyles } from 'libraries/styles';
import BasicImageList from './components/basicImageList';
import styles from './styles';
import I18n from '../../components/I18n/I18n';


const Gallery = ({ classes }) => (
    <Container maxWidth={'md'}>
        <div className={classes.space} />
        <Typography
            variant={'h3'}
            className={classes.title}
        >
            <I18n t="gallery" />
        </Typography>
        <BasicImageList className={classes.gallery}/>
        <div className={classes.spacer} />
    </Container>
);

export default withStyles(styles)(Gallery);
