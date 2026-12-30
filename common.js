const $ = s => document.querySelector(s);
const vnd = n => n.toLocaleString('vi-VN') + 'đ';
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};
const btn = (text, onclick) => el('button', { type: 'button', textContent: text, onclick });
const thumb = m => m.img ? el('img', { src: m.img, alt: m.name }) : el('div', { className: 'ph' });
async function api(url, { body, headers, ...opts } = {}) {
  const r = await fetch(url, { ...opts, headers: { 'Content-Type': 'application/json', ...headers }, body: body && JSON.stringify(body) });
  const d = await r.json().catch(() => ({ error: 'Lỗi máy chủ ' + r.status }));
  if (!r.ok) throw new Error(d.error);
  return d;
}
