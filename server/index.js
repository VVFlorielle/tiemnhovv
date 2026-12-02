import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DEFAULT_STORE_CODE = normalizeStoreCode(process.env.STORE_CODE) || null;
const DATABASE_URL = (process.env.DATABASE_URL || '').trim();

const DEFAULT_CORS_ORIGINS = [
  'https://tiemnhovv.pages.dev',
  'https://vvflorielle.pages.dev',
  'https://vvanvat.pages.dev',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://localhost:5180'
];

const configuredOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = new Set(configuredOrigins.length > 0 ? configuredOrigins : DEFAULT_CORS_ORIGINS);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin) || /^https:\/\/[a-z0-9-]+\.tiemnhovv\.pages\.dev$/i.test(origin)) {
        callback(null, true);
        return;
      }
      callback(null, true);
    },
    credentials: false
  })
);

app.use(express.json({ limit: '15mb' }));

if (!DATABASE_URL) {
  console.warn('[API] DATABASE_URL is not set. Database endpoints will return 503 until configured.');
}

const pool = DATABASE_URL
  ? new Pool({
      connectionString: DATABASE_URL,
      ssl: DATABASE_URL.includes('localhost') || DATABASE_URL.includes('127.0.0.1')
        ? false
        : { rejectUnauthorized: false }
    })
  : null;

function normalizeStoreCode(raw) {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'florielle' || val === 'anvat') return val;
  return null;
}

function inferStoreCodeFromPayload(item, fallback = 'florielle') {
  const explicit =
    normalizeStoreCode(item?.storeCode) ||
    normalizeStoreCode(item?.storeId) ||
    normalizeStoreCode(item?.card?.storeCode) ||
    normalizeStoreCode(item?.customer?.storeCode) ||
    normalizeStoreCode(item?.components?.storeCode);
  if (explicit) return explicit;

  const id = String(item?.id || '').trim();
  if (/^AV-?/i.test(id) || /^(mc|mt|lm|av|du|cb|snack)-/i.test(id)) return 'anvat';

  const cat = String(item?.categoryId || item?.category || '').trim();
  if (['my-cay', 'my-tron', 'lau-mini', 'an-vat-chien', 'tra-tra-sua', 'combo-nhom'].includes(cat)) {
    return 'anvat';
  }

  return DEFAULT_STORE_CODE || fallback;
}

let dbReady = false;

async function ensureSchema() {
  if (!pool) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vv_orders (
      id TEXT PRIMARY KEY,
      store_code TEXT NOT NULL DEFAULT 'florielle',
      status TEXT NOT NULL DEFAULT 'PENDING',
      payload JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_vv_orders_store_created
      ON vv_orders (store_code, created_at DESC);
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vv_products (
      id TEXT PRIMARY KEY,
      store_code TEXT NOT NULL DEFAULT 'florielle',
      is_archived BOOLEAN NOT NULL DEFAULT FALSE,
      payload JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_vv_products_store_archived
      ON vv_products (store_code, is_archived);
  `);
  dbReady = true;
}

async function requireDb(req, res, next) {
  if (!pool) {
    res.status(503).json({ error: 'DATABASE_URL chưa được cấu hình trên Render' });
    return;
  }
  if (!dbReady) {
    try {
      await ensureSchema();
    } catch (err) {
      console.error('[DB] Schema init failed:', err);
      res.status(500).json({ error: 'Không thể khởi tạo cấu trúc bảng Neon DB' });
      return;
    }
  }
  next();
}

app.get('/api/health', async (req, res) => {
  if (!pool) {
    res.status(200).json({
      status: 'degraded',
      database: 'Not configured',
      storeCode: DEFAULT_STORE_CODE || 'all',
      timestamp: new Date().toISOString()
    });
    return;
  }
  try {
    if (!dbReady) await ensureSchema();
    await pool.query('SELECT 1');
    res.json({
      status: 'online',
      database: 'Neon PostgreSQL Connected',
      storeCode: DEFAULT_STORE_CODE || 'all',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('[API] Health check DB error:', err);
    res.status(500).json({
      status: 'error',
      database: 'Neon connection failed',
      message: err.message
    });
  }
});

// ---------------- ORDERS ----------------

app.get('/api/orders', requireDb, async (req, res) => {
  try {
    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;
    const result = queryStore
      ? await pool.query(
          'SELECT id, store_code, status, payload, created_at FROM vv_orders WHERE store_code = $1 ORDER BY created_at DESC',
          [queryStore]
        )
      : await pool.query(
          'SELECT id, store_code, status, payload, created_at FROM vv_orders ORDER BY created_at DESC'
        );

    const list = result.rows.map((row) => ({
      ...(row.payload && typeof row.payload === 'object' ? row.payload : {}),
      id: row.id,
      storeCode: row.store_code,
      status: row.status
    }));
    res.json(list);
  } catch (err) {
    console.error('[API] GET /api/orders error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', requireDb, async (req, res) => {
  try {
    const body = req.body || {};
    const orderId = String(body.id || '').trim();
    if (!orderId) {
      res.status(400).json({ error: 'Thiếu mã đơn hàng id' });
      return;
    }

    const storeCode = DEFAULT_STORE_CODE || inferStoreCodeFromPayload(body);
    const status = String(body.status || 'PENDING').toUpperCase().trim();
    const payload = {
      ...body,
      id: orderId,
      storeCode,
      storeId: storeCode,
      status
    };

    await pool.query(
      `INSERT INTO vv_orders (id, store_code, status, payload, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET
         store_code = EXCLUDED.store_code,
         status = EXCLUDED.status,
         payload = EXCLUDED.payload,
         updated_at = NOW()`,
      [orderId, storeCode, status, JSON.stringify(payload)]
    );

    res.json({ success: true, orderId, storeCode });
  } catch (err) {
    console.error('[API] POST /api/orders error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/orders/:id', requireDb, async (req, res) => {
  try {
    const orderId = String(req.params.id || '').trim();
    if (!orderId) {
      res.status(400).json({ error: 'Thiếu mã đơn hàng cần xóa' });
      return;
    }

    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;
    const result = queryStore
      ? await pool.query('DELETE FROM vv_orders WHERE id = $1 AND store_code = $2 RETURNING id', [orderId, queryStore])
      : await pool.query('DELETE FROM vv_orders WHERE id = $1 RETURNING id', [orderId]);

    res.json({
      success: true,
      deletedId: orderId,
      deletedCount: result.rowCount || 0
    });
  } catch (err) {
    console.error('[API] DELETE /api/orders/:id error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders/bulk-delete', requireDb, async (req, res) => {
  try {
    const rawIds = Array.isArray(req.body?.ids) ? req.body.ids : [];
    const ids = [...new Set(rawIds.map((id) => String(id || '').trim()).filter(Boolean))];
    if (ids.length === 0) {
      res.json({ success: true, deletedIds: [], deletedCount: 0 });
      return;
    }

    const queryStore = normalizeStoreCode(req.body?.storeCode) || DEFAULT_STORE_CODE;
    const result = queryStore
      ? await pool.query(
          'DELETE FROM vv_orders WHERE id = ANY($1::text[]) AND store_code = $2 RETURNING id',
          [ids, queryStore]
        )
      : await pool.query('DELETE FROM vv_orders WHERE id = ANY($1::text[]) RETURNING id', [ids]);

    res.json({
      success: true,
      deletedIds: result.rows.map((r) => r.id),
      deletedCount: result.rowCount || 0
    });
  } catch (err) {
    console.error('[API] POST /api/orders/bulk-delete error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ---------------- PRODUCTS ----------------

app.get('/api/products', requireDb, async (req, res) => {
  try {
    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;
    const includeArchived = req.query.includeArchived === 'true';

    let sql = 'SELECT id, store_code, is_archived, payload FROM vv_products WHERE 1=1';
    const params = [];

    if (queryStore) {
      params.push(queryStore);
      sql += ` AND store_code = $${params.length}`;
    }
    if (!includeArchived) {
      sql += ' AND is_archived = FALSE';
    }
    sql += ' ORDER BY updated_at DESC';

    const result = await pool.query(sql, params);
    const list = result.rows.map((row) => ({
      ...(row.payload && typeof row.payload === 'object' ? row.payload : {}),
      id: row.id,
      storeCode: row.store_code,
      isArchived: Boolean(row.is_archived)
    }));
    res.json(list);
  } catch (err) {
    console.error('[API] GET /api/products error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', requireDb, async (req, res) => {
  try {
    const body = req.body || {};
    const productId = String(body.id || '').trim();
    if (!productId) {
      res.status(400).json({ error: 'Thiếu mã sản phẩm id' });
      return;
    }

    const storeCode = DEFAULT_STORE_CODE || inferStoreCodeFromPayload(body);
    const isArchived = Boolean(body.isArchived);
    const payload = {
      ...body,
      id: productId,
      storeCode,
      storeId: storeCode,
      isArchived
    };

    await pool.query(
      `INSERT INTO vv_products (id, store_code, is_archived, payload, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET
         store_code = EXCLUDED.store_code,
         is_archived = EXCLUDED.is_archived,
         payload = EXCLUDED.payload,
         updated_at = NOW()`,
      [productId, storeCode, isArchived, JSON.stringify(payload)]
    );

    res.json({ success: true, productId, storeCode, isArchived });
  } catch (err) {
    console.error('[API] POST /api/products error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', requireDb, async (req, res) => {
  try {
    const productId = String(req.params.id || '').trim();
    if (!productId) {
      res.status(400).json({ error: 'Thiếu mã sản phẩm' });
      return;
    }

    const hardDelete = req.query.hard === 'true';
    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;

    if (hardDelete) {
      const result = queryStore
        ? await pool.query('DELETE FROM vv_products WHERE id = $1 AND store_code = $2 RETURNING id', [productId, queryStore])
        : await pool.query('DELETE FROM vv_products WHERE id = $1 RETURNING id', [productId]);
      res.json({ success: true, productId, deletedCount: result.rowCount || 0 });
      return;
    }

    const result = queryStore
      ? await pool.query(
          'UPDATE vv_products SET is_archived = TRUE, updated_at = NOW() WHERE id = $1 AND store_code = $2 RETURNING id',
          [productId, queryStore]
        )
      : await pool.query(
          'UPDATE vv_products SET is_archived = TRUE, updated_at = NOW() WHERE id = $1 RETURNING id',
          [productId]
        );

    res.json({ success: true, productId, archivedCount: result.rowCount || 0 });
  } catch (err) {
    console.error('[API] DELETE /api/products/:id error:', err);
    res.status(500).json({ error: err.message });
  }
});

ensureSchema().catch((err) => {
  console.warn('[DB] Startup ensureSchema warning:', err.message);
});

app.listen(PORT, () => {
  console.log(`[API] tiemnhovv backend listening on port ${PORT} (store: ${DEFAULT_STORE_CODE || 'all'})`);
});
