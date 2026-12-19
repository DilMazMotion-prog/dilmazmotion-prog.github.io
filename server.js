import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_HTML_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/cari-homestay-malaysia.html', 'cari-homestay-malaysia.html'],
  ['/play-learn-fun.html', 'play-learn-fun.html'],
  ['/travel-expense-tracker.html', 'travel-expense-tracker.html'],
]);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

for (const [routePath, filename] of ALLOWED_HTML_FILES) {
  app.get(routePath, (_req, res) => {
    res.sendFile(path.join(__dirname, filename));
  });
}

app.use((_req, res) => {
  res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Static site server listening on http://${HOST}:${PORT}`);
});
