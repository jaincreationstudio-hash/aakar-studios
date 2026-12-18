import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Strips dev-only offline blocks before Vite finalizes dist/index.html
      {
        name: 'portable-offline-html',
        apply: 'build' as const,
        transformIndexHtml(html: string): string {
          return html
            .replace(
              /<!-- aakar-offline-data-start -->[\s\S]*?<!-- aakar-offline-data-end -->\s*/g,
              ''
            )
            .replace(
              /<!-- aakar-portable-fallback-start -->[\s\S]*?<!-- aakar-portable-fallback-end -->\s*/g,
              ''
            )
            .replace(
              /<script\s+type="module"\s+crossorigin\s+src="([^"]+)"\s*><\/script>/g,
              '<script defer src="$1"></script>'
            )
            .replace(
              /<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+)"\s*>/g,
              '<link rel="stylesheet" href="$1">'
            );
        },
      },
      // Copies src/assets into dist/, makes dist/index.html 100% self-contained
      // for Safari/file:// double-click, and embeds the compiled base64 bundle
      // into root index.html so extracting the ZIP and double-clicking index.html works anywhere.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distBundleDir = path.resolve(distDir, 'assets');
          if (fs.existsSync(distBundleDir)) {
            const files = fs.readdirSync(distBundleDir);
            const jsFile = files.find((f) => f.endsWith('.js'));
            if (jsFile) {
              const b64 = fs.readFileSync(path.resolve(distBundleDir, jsFile)).toString('base64');

              // 1. Update root index.html offline data block
              const rootIndexPath = path.resolve(__dirname, 'index.html');
              if (fs.existsSync(rootIndexPath)) {
                const rootHtml = fs.readFileSync(rootIndexPath, 'utf8');
                const updatedRootHtml = rootHtml.replace(
                  /<!-- aakar-offline-data-start -->[\s\S]*?<!-- aakar-offline-data-end -->/,
                  `<!-- aakar-offline-data-start -->\n    <script id="aakar-offline-code" type="text/plain">${b64}</script>\n    <!-- aakar-offline-data-end -->`
                );
                if (updatedRootHtml !== rootHtml) {
                  fs.writeFileSync(rootIndexPath, updatedRootHtml, 'utf8');
                }
              }

              // 2. Make dist/index.html self-contained so file:// works on Safari/mobile too
              const distIndexPath = path.resolve(distDir, 'index.html');
              if (fs.existsSync(distIndexPath)) {
                const distHtml = fs.readFileSync(distIndexPath, 'utf8');
                const inlineRunner = `<script id="aakar-dist-code" type="text/plain">${b64}</script>\n    <script>(function(){var e=document.getElementById('aakar-dist-code');if(!e)return;var b=atob(e.textContent.replace(/\\s+/g,'')),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);var s=document.createElement('script');s.text=new TextDecoder('utf-8').decode(u);document.body.appendChild(s);})();</script>`;
                const updatedDistHtml = distHtml.replace(
                  /<script\s+defer\s+src="[^"]+"\s*><\/script>/,
                  ''
                ).replace('</body>', `  ${inlineRunner}\n  </body>`);
                fs.writeFileSync(distIndexPath, updatedDistHtml, 'utf8');
              }
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          format: 'iife' as const,
        },
      },
    },
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
