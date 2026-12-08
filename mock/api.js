// Навчальний мок-сервер магазину. Не змінюйте цей файл — він не є частиною завдання.
import { PRODUCTS, REVIEWS } from './data.js';

const DELAY = 400;
let db;

function reset() {
  db = {
    products: structuredClone(PRODUCTS),
    reviews: structuredClone(REVIEWS),
    favorites: [],
    orders: [],
    nextReviewId: 100,
    nextOrderId: 1,
  };
}
reset();

const json = (res, status, body) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
};

const readBody = (req) =>
  new Promise((resolve) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
  });

const withRating = (p) => {
  const list = db.reviews.filter((r) => r.productId === p.id);
  const rating = list.length ? Math.round((list.reduce((s, r) => s + r.rating, 0) / list.length) * 10) / 10 : null;
  return { ...p, rating, reviewsCount: list.length };
};

async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname.replace(/^\/api/, '');
  const method = req.method;
  let m;

  if (method === 'POST' && path === '/__reset') {
    reset();
    return json(res, 200, { ok: true });
  }

  await new Promise((r) => setTimeout(r, DELAY));

  if (method === 'GET' && path === '/products') {
    const q = (url.searchParams.get('q') || '').trim().toLowerCase();
    const category = url.searchParams.get('category') || '';
    const list = db.products
      .filter((p) => !q || p.title.toLowerCase().includes(q))
      .filter((p) => !category || p.category === category)
      .map(withRating);
    return json(res, 200, list);
  }
  if (method === 'GET' && (m = path.match(/^\/products\/(\d+)$/))) {
    const p = db.products.find((x) => x.id === Number(m[1]));
    return p ? json(res, 200, withRating(p)) : json(res, 404, { message: 'Товар не знайдено' });
  }
  if (method === 'GET' && (m = path.match(/^\/products\/(\d+)\/reviews$/))) {
    return json(res, 200, db.reviews.filter((r) => r.productId === Number(m[1])));
  }
  if (method === 'POST' && (m = path.match(/^\/products\/(\d+)\/reviews$/))) {
    const body = await readBody(req);
    const rating = Number(body.rating);
    const text = String(body.text || '').trim();
    if (!text || !(rating >= 1 && rating <= 5)) return json(res, 400, { message: 'Некоректний відгук' });
    const review = { id: db.nextReviewId++, productId: Number(m[1]), author: String(body.author || 'Гість'), rating, text };
    db.reviews.push(review);
    return json(res, 201, review);
  }
  if (method === 'GET' && path === '/favorites') {
    return json(res, 200, db.favorites);
  }
  if (method === 'PUT' && (m = path.match(/^\/favorites\/(\d+)$/))) {
    const id = Number(m[1]);
    const p = db.products.find((x) => x.id === id);
    if (!p) return json(res, 404, { message: 'Товар не знайдено' });
    if (p.noFavorites) return json(res, 409, { message: 'Цей товар не можна додати в обране' });
    db.favorites = db.favorites.includes(id) ? db.favorites.filter((x) => x !== id) : [...db.favorites, id];
    return json(res, 200, db.favorites);
  }
  if (method === 'GET' && path === '/orders') {
    return json(res, 200, db.orders);
  }
  if (method === 'POST' && path === '/orders') {
    const body = await readBody(req);
    const items = Array.isArray(body.items) ? body.items : [];
    if (!items.length) return json(res, 400, { message: 'Порожнє замовлення' });
    for (const it of items) {
      const p = db.products.find((x) => x.id === Number(it.id));
      if (!p || p.stock < it.qty) return json(res, 409, { message: `Недостатньо товару: ${p ? p.title : it.id}` });
    }
    let total = 0;
    for (const it of items) {
      const p = db.products.find((x) => x.id === Number(it.id));
      p.stock -= it.qty;
      total += p.price * it.qty;
    }
    const order = { id: db.nextOrderId++, items: items.map((it) => ({ id: Number(it.id), qty: it.qty })), total, createdAt: new Date().toISOString() };
    db.orders.unshift(order);
    return json(res, 201, order);
  }
  return json(res, 404, { message: 'Not found' });
}

export function mockApi() {
  const mw = (req, res, next) => (req.url.startsWith('/api/') ? handle(req, res) : next());
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use(mw);
    },
    configurePreviewServer(server) {
      server.middlewares.use(mw);
    },
  };
}
