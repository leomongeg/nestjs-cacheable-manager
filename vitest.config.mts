import { defineConfig } from 'vitest/config';

export default defineConfig({
  oxc: {
    // NestJS relies on legacy decorators and `design:*` metadata for DI.
    decorator: { legacy: true, emitDecoratorMetadata: true },
  },
  test: {
    globals: true,
    include: ['tests/e2e/**/*.spec.ts'],
    fileParallelism: false,
  },
});
