import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

const PORT = process.env.PORT || 3001;

// TODO: подключить SQLite (server/db.js)
// TODO: POST /login (никнейм, без персональных данных)
// TODO: POST /games (публикация)
// TODO: GET /games (лента)
// TODO: GET /games/:id (запуск чужой игры)

app.get('/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
