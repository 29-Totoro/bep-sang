import { redis, getMenu, isAdmin, handle } from './_db.js';

export default handle(async (req, res) => {
  if (req.method === 'GET') return res.json(await getMenu());
  if (!isAdmin(req)) return res.status(401).json({ error: 'Sai mật khẩu' });
  if (req.method === 'DELETE') {
    await redis('HDEL', 'menu', String(req.query.id));
    return res.json({ ok: true });
  }
  if (req.method !== 'POST') return res.status(405).end();

  const b = req.body || {};
  const name = String(b.name || '').trim().slice(0, 80);
  const price = Number(b.price);
  const img = String(b.img || '');
  if (!name || !Number.isInteger(price) || price < 0 || img.length > 150000)
    return res.status(400).json({ error: 'Tên, giá hoặc ảnh không hợp lệ' });

  const item = { id: String(b.id || Date.now()), name, price, img, soldOut: !!b.soldOut };
  await redis('HSET', 'menu', item.id, JSON.stringify(item));
  res.json(item);
});
