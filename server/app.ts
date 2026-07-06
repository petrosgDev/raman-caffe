/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { apiRouter } from './api';

const app = express();

// JSON and URL-encoded body parsers for robust API payload transmission
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Register modern REST endpoints
app.use('/api', apiRouter);

// Health probe route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Aurelia Engine Online', time: new Date().toISOString() });
});

export { app };
