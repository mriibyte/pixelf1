import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Playwright specs live in tests/e2e and are not part of the unit run.
    include: ['tests/**/*.test.ts'],
  },
});
