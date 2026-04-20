import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { initDb } from './db/database.js';

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'life-assistant-server' });
});

app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);

const port = process.env.PORT || 4000;

initDb(process.env.DATABASE_URL)
  .then(() => {
    app.listen(port, () => {
      console.log(`Life Assistant API running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Impossible de démarrer le serveur:', error);
    process.exit(1);
  });
