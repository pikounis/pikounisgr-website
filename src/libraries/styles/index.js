// v4-style styling API on top of MUI v5+ (emotion), via tss-react.
// withStyles(styles)(Component) injects `classes`, like @material-ui/core/styles did,
// so it still works inside compose(...).
import { withStyles as tssWithStyles } from 'tss-react/mui';

export const withStyles = (styles) => (Component) => tssWithStyles(Component, styles);

