const express = require('express');
const Database = require('better-sqlite3');

const db = new Database('a.db');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get('/api/products', (req, res) => {
  const rows = db.prepare(`
    SELECT p.*, f.farm_name
    FROM Products p
    JOIN Farms f ON p.farm_id = f.farm_id
  `).all();
  res.json(rows);
});

app.get('/api/farm-products', (req, res) => {
  const rows = db.prepare(`
    SELECT p.product_id, p.product_name, p.description, p.price, p.image
    FROM Products p
    WHERE p.farm_id = ?
  `).all(req.query.farm);
  res.json(rows);
});

app.post('/api/login', (req, res) => {
  const { email, password, role } = req.body;
  const user = db.prepare(
    'SELECT user_id, full_name, role FROM Users WHERE email=? AND password=? AND role=?'
  ).get(email, password, role);
  res.json(user ? { ok: true, user } : { ok: false });
});
app.post('/api/orders', (req, res) => {
  const { consumer_id, items } = req.body;
  if (!consumer_id || !Array.isArray(items) || items.length === 0) {
    return res.json({ ok: false });
  }
  const orderId = db.prepare(
    'INSERT INTO Orders (consumer_id) VALUES (?)'
  ).run(consumer_id).lastInsertRowid;
  const add = db.prepare(
    'INSERT INTO Order_details (order_id, product_id, quantity) VALUES (?, ?, ?)'
  );
  items.forEach(i => add.run(orderId, i.product_id, i.qty));
  res.json({ ok: true, order_id: Number(orderId) });
});
app.listen(process.env.PORT || 3000, () => {
  console.log('Server running: http://localhost:3000');
});