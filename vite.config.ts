import { readdirSync } from 'fs';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const htmlInputs = readdirSync(__dirname)
  .filter((file) => file.endsWith('.html'))
  .reduce<Record<string, string>>((inputs, file) => {
    const name = file.replace(/\.html$/, '');
    inputs[name] = resolve(__dirname, file);
    return inputs;
  }, {});

const rollupInputs = Object.keys(htmlInputs).length > 0
  ? htmlInputs
  : { main: resolve(__dirname, 'index.html') };

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/4513_2_website/',
  server: {
    port: 5173,
    host: '0.0.0.0'
  },
  build: {
    outDir: 'build',
    rollupOptions: {
      input: rollupInputs
    }
  }
});
