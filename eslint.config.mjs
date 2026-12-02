// ESLint 9 flat config: Airbnb rules (via eslint-config-airbnb-extended) plus this
// project's overrides, ported from the old .eslintrc.json.
import js from '@eslint/js';
import globals from 'globals';
import { configs, plugins } from 'eslint-config-airbnb-extended';

export default [
    { ignores: ['build/**', 'node_modules/**'] },
    js.configs.recommended,
    plugins.stylistic,
    plugins.importX,
    plugins.react,
    plugins.reactA11y,
    plugins.reactHooks,
    ...configs.base.recommended,
    ...configs.react.recommended,
    {
        files: ['**/*.{js,jsx,mjs}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.browser },
            parserOptions: { ecmaVersion: 'latest', ecmaFeatures: { jsx: true } },
        },
        rules: {
            'import-x/prefer-default-export': 'off',
            'import-x/no-cycle': 'off',
            'import-x/no-unresolved': 'off',
            'no-use-before-define': 'off',
            'no-unused-expressions': 'off',
            'react/no-array-index-key': 'warn',
            'react/jsx-props-no-spreading': 'off',
            'no-param-reassign': 'off',
            'no-shadow': 'off',
            'no-console': 'off',
            // Indent with 4 spaces
            '@stylistic/indent': ['error', 4],
            // Indent JSX and props with 4 spaces
            'react/jsx-indent': ['error', 4],
            'react/jsx-indent-props': ['error', 4],
            // JSX in .js files allowed
            'react/jsx-filename-extension': ['warn', { extensions: ['.js', '.jsx'] }],
            'jsx-a11y/click-events-have-key-events': 'off',
            'jsx-a11y/no-static-element-interactions': 'off',
            'react-hooks/exhaustive-deps': 'off',
            'react/prop-types': 'off',
            'react/jsx-uses-react': 'off',
            'react/react-in-jsx-scope': 'off',
            // Newer Airbnb rules that conflict with this codebase's conventions
            // (index.js `export { default } from` re-exports, arrow-function components).
            'no-restricted-exports': 'off',
            'react/function-component-definition': 'off',
        },
    },
    {
        // Create React App service worker reads build-time process.env values.
        files: ['src/serviceWorker.js'],
        languageOptions: { globals: { process: 'readonly' } },
    },
    {
        // Build config runs in Node.
        files: ['webpack/**/*.js', 'eslint.config.mjs'],
        languageOptions: { globals: { ...globals.node }, sourceType: 'commonjs' },
        rules: { 'import-x/no-extraneous-dependencies': 'off' },
    },
    {
        files: ['eslint.config.mjs'],
        languageOptions: { sourceType: 'module' },
    },
];
