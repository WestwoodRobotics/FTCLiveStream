import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
	plugins: [sveltekit()],
	// A separate cache lets `bun run demo` run next to `bun run dev`
	cacheDir: mode === 'demo' ? 'node_modules/.vite-demo' : undefined
}));
