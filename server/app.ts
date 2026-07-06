/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { apiRouter } from './api';
import { initDb } from './db';

const app = express();

// JSON and URL-encoded body parsers for robust API payload transmission
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize DB middleware on every serverless request (or once if cached)
let initialized = false;
async function ensureDb() {
  if (!initialized) {
    await initDb();
    initialized = true;
  }
}

app.use(async (req, res, next) => {
  try {
    await ensureDb();
    next();
  } catch (err) {
    console.error('Error in database initialization middleware:', err);
    res.status(500).json({ error: 'Database initialization failed' });
  }
});

// Register modern REST endpoints AFTER the database initialization middleware
app.use('/api', apiRouter);

// Health probe route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Aurelia Engine Online', time: new Date().toISOString() });
});

export { app };
