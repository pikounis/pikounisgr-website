import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const src = (dir) => fileURLToPath(new URL(`./src/${dir}`, import.meta.url));

// The URL path the site is served from. '/' by default (local dev and pikounis.gr);
// set BASE_PATH=/pikounisgr-website to build for pikounis.github.io/pikounisgr-website/.
const base = `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`;

export default defineConfig({
    base,
    plugins: [react()],
    resolve: {
        // Bare imports from src/, e.g. `import App from 'components/app/App'` (see jsconfig.json).
        alias: ['assets', 'components', 'libraries', 'routes', 'themes'].map((dir) => ({
            find: new RegExp(`^${dir}(?=/|$)`),
            replacement: src(dir),
        })),
    },
    server: {
        host: true,
        open: true,
    },
    build: {
        outDir: 'build',
    },
});
