/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { apiRouter } from './server/api';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON and URL-encoded body parsers for robust API payload transmission
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Register modern REST endpoints
  app.use('/api', apiRouter);

  // Health probe route
  app.get('/api/health', (req, res) => {
    res.json({ status: 'Aurelia Engine Online', time: new Date().toISOString() });
  });

  // Setup Vite development middleware OR serve built static assets in production
  if (process.env.NODE_ENV !== 'production') {
    console.log('Mounting Vite middleware in Development Mode...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    console.log('Serving compiled assets in Production Mode...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`=======================================================`);
    console.log(`  AURELIA Fine Dining Platform Online at port ${PORT}`);
    console.log(`  URL: http://localhost:${PORT}`);
    console.log(`=======================================================`);
  });
}

startServer().catch(err => {
  console.error('Failed to start Aurelia Server:', err);
  process.exit(1);
});
