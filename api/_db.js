import { createClient } from 'redis';

const REDIS_URL = process.env.REDIS_URL;
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

let client;

export async function redis(...cmd) {
  if (REDIS_URL) {
    if (!client?.isOpen) {
      client = createClient({ url: REDIS_URL, socket: {
        connectTimeout: 5000,
        reconnectStrategy: n => n > 2 ? new Error('Không kết nối được Redis') : 200,
      } });
      client.on('error', e => console.error(e));
      await client.connect();
    }
    return client.sendCommand(cmd.map(String));
  }
  if (!URL_ || !TOKEN) throw new Error('Chưa kết nối Redis (xem README)');
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  const d = await r.json();
  if (d.error) throw new Error(d.error);
  return d.result;
}

export async function getMenu() {
  const a = await redis('HGETALL', 'menu');
  return a.filter((_, i) => i % 2).map(s => JSON.parse(s)).sort((x, y) => x.id.localeCompare(y.id));
}

export const isAdmin = req =>
  !!process.env.ADMIN_PASSWORD && req.headers['x-admin-password'] === process.env.ADMIN_PASSWORD;

export const handle = fn => async (req, res) => {
  try { await fn(req, res); } catch (e) { res.status(500).json({ error: e.message }); }
};
