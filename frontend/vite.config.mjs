import { defineConfig } from 'vite';
import { enquiryHandler } from '../backend/enquiries.mjs';

// Use the same POST handler during development, preview and standalone hosting.
function attachEnquiries(server) {
  server.middlewares.use('/api/enquiries', enquiryHandler());
}

export default defineConfig({
  plugins: [{
    name: 'staymatrix-enquiries',
    configureServer: attachEnquiries,
    configurePreviewServer(server) {
      attachEnquiries(server);
      // Only content-hashed bundles can safely keep a year-long immutable lifetime.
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
