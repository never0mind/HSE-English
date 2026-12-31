import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outTmpDir = resolve(rootDir, '.dist-standalone');
const targetHtml = resolve(rootDir, '..', 'english-trainer.html');

await build({
  root: rootDir,
  configFile: false,
  plugins: [react(), tailwindcss()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: outTmpDir,
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      input: resolve(rootDir, 'src/main.tsx'),
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'bundle.js',
        assetFileNames: 'bundle.[ext]',
      },
    },
  },
});

const js = readFileSync(resolve(outTmpDir, 'bundle.js'), 'utf8').replace(
  /<\/script>/gi,
  '<\\/script>',
);
const css = readFileSync(resolve(outTmpDir, 'bundle.css'), 'utf8');
const faviconBase64 = readFileSync(
  resolve(rootDir, 'public/favicon.png'),
).toString('base64');

const html = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover"
    />
    <meta name="theme-color" content="#FAF9F6" />
    <meta name="color-scheme" content="light dark" />
    <script>
      (function () {
        try {
          var pref = localStorage.getItem('hse_english_theme') || 'system';
          var dark =
            pref === 'dark' ||
            (pref === 'system' &&
              window.matchMedia &&
              window.matchMedia('(prefers-color-scheme: dark)').matches);
          if (dark) document.documentElement.classList.add('dark');
          var m = document.querySelector('meta[name="theme-color"]');
          if (m) m.setAttribute('content', dark ? '#0E1320' : '#FAF9F6');
        } catch (e) {}
      })();
    </script>
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="HSE English" />
    <link rel="manifest" href="./manifest.json" />
    <link rel="icon" type="image/png" sizes="64x64" href="data:image/png;base64,${faviconBase64}" />
    <link rel="apple-touch-icon" sizes="180x180" href="./apple-touch-icon.png" />
    <title>HSE English Trainer — Writing Task 1 & 2</title>
    <style>${css}</style>
  </head>
  <body class="bg-paper text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
    <div id="root"></div>
    <script>${js}</script>
  </body>
</html>
`;

writeFileSync(targetHtml, html, 'utf8');
rmSync(outTmpDir, { recursive: true, force: true });

const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Built standalone offline file: ${targetHtml} (${sizeKb} KB)`);
