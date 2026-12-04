const express = require('express');
const cors = require('cors');
const songRoutes = require('./routes/songRoutes');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ status: 'ok', name: 'Apni Mehfil API' }));
app.use('/api/songs', songRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});
module.exports = app;