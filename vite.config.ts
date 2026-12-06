import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	base: process.env.PUBLIC_PATH || '/',
	define: {
		'process.env.PUBLIC_PATH': JSON.stringify(process.env.PUBLIC_PATH || '/'),
	},
	server: {
		port: 8080,
		open: true,
	},
	build: {
		outDir: 'dist',
	},
	css: {
		modules: {
			generateScopedName: '[name]__[local]__[hash:base64:5]',
		},
	},
});
