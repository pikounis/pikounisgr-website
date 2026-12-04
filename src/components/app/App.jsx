import { BrowserRouter as Router, Routes, Route } from 'react-router';
import {
    Home, About, YachtSupplies, Gallery, Awards, Contact, Today,
} from 'routes';
import ButtonAppBar from 'components/layout';
import I18n from 'components/I18n/I18n';

const pages = [
    { path: '', Component: Home },
    { path: 'today', Component: Today },
    { path: 'about', Component: About },
    { path: 'yacht-supplies', Component: YachtSupplies },
    { path: 'gallery', Component: Gallery },
    { path: 'awards', Component: Awards },
    { path: 'contact', Component: Contact },
];

// React Router 6+ has no regex params, so register every page under each locale prefix:
// "/gallery" (default locale), "/el/gallery" and "/en/gallery".
const prefixes = ['', ...I18n.locales.map((locale) => `/${locale}`)];

const App = () => (
    <div className="App">
        <Router basename={import.meta.env.BASE_URL}>
            <ButtonAppBar>
                <Routes>
                    {prefixes.map((prefix) => pages.map(({ path, Component }) => (
                        <Route
                            key={`${prefix}/${path}`}
                            path={`${prefix}/${path}`}
                            element={<Component />}
                        />
                    )))}
                </Routes>
            </ButtonAppBar>
        </Router>
    </div>
);

export default App;
