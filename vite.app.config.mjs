import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  configFile: false,
  plugins: [svelte()],
  build: {
    outDir: path.join(root, 'static', 'app-svelte'),
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        room: path.join(root, 'svelte', 'pages', 'room.js'),
        results: path.join(root, 'svelte', 'pages', 'results.js'),
        history: path.join(root, 'svelte', 'pages', 'history.js'),
        turmas: path.join(root, 'svelte', 'pages', 'turmas.js'),
        login: path.join(root, 'svelte', 'pages', 'login.js'),
        'auth-form': path.join(root, 'svelte', 'pages', 'auth-form.js'),
        'admin-login': path.join(root, 'svelte', 'pages', 'admin-login.js'),
        admin: path.join(root, 'svelte', 'pages', 'admin.js'),
        'admin-turma': path.join(root, 'svelte', 'pages', 'admin-turma.js'),
        gallery: path.join(root, 'svelte', 'pages', 'gallery.js'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: '[name][extname]',
      },
    },
  },
});
