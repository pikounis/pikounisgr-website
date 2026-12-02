import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const src = (dir) => fileURLToPath(new URL(`./src/${dir}`, import.meta.url));

export default defineConfig({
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
