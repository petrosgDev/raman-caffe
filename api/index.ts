/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { app } from '../server/app';
import { initDb } from '../server/db';

// In serverless environments, initialize the DB connection on first run/boot
let initialized = false;

async function ensureDb() {
  if (!initialized) {
    await initDb();
    initialized = true;
  }
}

// Wrap the express app with database initialization middleware
app.use(async (req, res, next) => {
  try {
    await ensureDb();
    next();
  } catch (err) {
    console.error('Error in database initialization middleware:', err);
    res.status(500).json({ error: 'Database initialization failed' });
  }
});

export default app;
