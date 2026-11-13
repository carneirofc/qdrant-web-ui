import js from '@eslint/js';
import globals from 'globals';
import google from 'eslint-config-google';
import react from 'eslint-plugin-react';
import prettier from 'eslint-config-prettier';

// eslint-config-google still ships eslintrc-era rules that ESLint 9 removed
const { 'valid-jsdoc': _validJsdoc, 'require-jsdoc': _requireJsdoc, ...googleRules } = google.rules;

export default [
  {
    ignores: ['node_modules/', 'build/', 'dist/', '**/*.test.js', '**/*.test.jsx'],
  },
  js.configs.recommended,
  { rules: googleRules },
  prettier,
  react.configs.flat.recommended,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    linterOptions: {
      // ESLint 9 warns on these by default; keep the ESLint 8 behaviour
      reportUnusedDisableDirectives: 'off',
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'max-len': [
        'error',
        {
          code: 120,
          ignoreComments: true,
          ignoreTemplateLiterals: true,
          ignoreUrls: true,
        },
      ],
      'no-process-env': 'off',
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^React$',
          // ESLint 9 started checking catch parameters by default
          caughtErrors: 'none',
        },
      ],
    },
  },
];
