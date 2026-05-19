import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';
import routes from './routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3001;

const app = express();
app.use(cors());
app.use(express.json({ limit: '32kb' }));

app.use('/api', routes);

const itemCount = db.prepare('SELECT COUNT(*) AS c FROM items').get().c;
if (itemCount === 0) {
  console.log('No items found — run `npm run seed` from project root.');
}

const clientDist = path.join(__dirname, '..', '..', 'client', 'dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) next();
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Shelter Pals API on http://localhost:${PORT}`);
  console.log(`  GET  /api/items`);
  console.log(`  POST /api/vote`);
  console.log(`  GET  /api/results`);
});
