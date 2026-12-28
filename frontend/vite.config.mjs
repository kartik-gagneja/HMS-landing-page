import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'preview-cache',
    configurePreviewServer(server) {
      // Build badalne par hash wala filename badal jaata hai, isliye in files ko ek saal tak cache kar sakte hain.
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0];
        if (path.startsWith('/assets/')) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (/\.(webp|webm|mp4|woff2)$/.test(path)) {
          res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
        }
        next();
      });
    },
  }],
});
