import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // .github/scripts holds node:test suites that CI runs with `node --test`;
    // vitest finds no suite in them and fails the run.
    exclude: [...configDefaults.exclude, '.github/**'],
  },
});
