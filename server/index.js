import express from 'express';
import dotenv from 'dotenv';
import { createPool, checkDatabase } from './db.js';
import { createMenuRouter } from './routes/menu.js';
import { createOrdersRouter } from './routes/orders.js';

dotenv.config();

const app = express();
const port = Number(process.env.SERVER_PORT || 4000);
let pool;

const getPool = () => {
  if (!pool) {
    pool = createPool();
  }
  return pool;
};

app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', async (_request, response) => {
  try {
    await checkDatabase(getPool());
    response.json({
      status: 'ok',
      service: 'camilla-cafe-api',
      database: 'connected',
    });
  } catch {
    response.status(503).json({
      status: 'unavailable',
      service: 'camilla-cafe-api',
      database: 'unavailable',
      message: 'Database connection could not be established.',
    });
  }
});

app.use('/api/menu', createMenuRouter(getPool));
app.use('/api/orders', createOrdersRouter(getPool));

app.use((_request, response) => {
  response.status(404).json({ message: 'Endpoint not found.' });
});

const server = app.listen(port, '127.0.0.1', () => {
  console.log(`Camilla Cafe API listening on http://127.0.0.1:${port}`);
});

async function shutdown() {
  server.close();
  if (pool) {
    await pool.end();
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
