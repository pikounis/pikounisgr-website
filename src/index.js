import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@material-ui/core/CssBaseline';

import Providers from 'providers';
import App from 'components/app/App';
import { lightTheme } from 'themes';

import * as serviceWorker from './serviceWorker';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Providers
            options={{ appName: '' }}
            theme={lightTheme}
            maxNotifications={3}
        >
            <CssBaseline />
            <App />
        </Providers>
    </StrictMode>,
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
