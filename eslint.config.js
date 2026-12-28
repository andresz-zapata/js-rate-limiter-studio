import js from '@eslint/js';
import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['coverage/**']),
    {
      files: ['**/*.js'],
      ignores: ['public/**'],
      extends: [js.configs.recommended],
      languageOptions: { globals: globals.node },
    },
    {
      files: ['public/**/*.js'],
      extends: [js.configs.recommended],
      languageOptions: { globals: globals.browser },
    },
  ]);