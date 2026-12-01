import { defineConfig } from 'vitest/config';
export default defineConfig({ test: { include: ['scripts/verify/**/*.test.ts', 'src/**/*.test.ts'] } });
