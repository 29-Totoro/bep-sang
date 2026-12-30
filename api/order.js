import { redis, getMenu, isAdmin, handle } from './_db.js';

export default handle(async (req, res) => {
  if (req.method === 'GET') {
    if (!isAdmin(req)) return res.status(401).json({ error: 'Sai mật khẩu' });
    return res.json((await redis('LRANGE', 'orders', 0, 49)).map(s => JSON.parse(s)));
  }
  if (req.method !== 'POST') return res.status(405).end();

  const { items = [], table = '', note = '' } = req.body || {};
  const menu = await getMenu();
  // Giá luôn lấy từ máy chủ, không tin giá khách gửi lên
  const lines = (Array.isArray(items) ? items : []).slice(0, 30).flatMap(i => {
    const m = menu.find(x => x.id === i?.id && !x.soldOut);
    const qty = Math.floor(Number(i?.qty));
    return m && qty > 0 && qty <= 50 ? [{ name: m.name, price: m.price, qty }] : [];
  });
  if (!lines.length) return res.status(400).json({ error: 'Các món đã chọn không còn bán' });

  const order = {
    time: Date.now(), table: String(table).slice(0, 40), note: String(note).slice(0, 200),
    lines, total: lines.reduce((s, l) => s + l.price * l.qty, 0),
  };
  await redis('LPUSH', 'orders', JSON.stringify(order));
  await redis('LTRIM', 'orders', 0, 199);
  res.json(order);
});
