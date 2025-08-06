import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';
/// <reference types="vitest" />

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
	},
	test: {
		globals: true,
		environment: 'jsdom',
		setupFiles: './src/setupTests.ts',
		coverage: {
			include: ['src/**/*.{js,ts,tsx}'],
			exclude: ['src/App.tsx', 'src/main.tsx', 'src/App.tsx', 'src/vite-env.d.ts', 'src/interfaces/index.ts'],
		},
	},
});
