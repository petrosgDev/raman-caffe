/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import path from 'path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { initDb } from './server/db';
import { app } from './server/app';

async function startServer() {
  const PORT = 3000;

  // Sync / seed Firestore in the background so it never blocks server startup or locks up Vite
  initDb().catch(err => {
    console.error('❌ Failed to synchronize with Google Cloud Firestore:', err);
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
