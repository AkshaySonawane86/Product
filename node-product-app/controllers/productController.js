const db = require('../config/db');

exports.getAll = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  const query = `
    SELECT p.id AS ProductId, p.name AS ProductName, c.id AS CategoryId, c.name AS CategoryName
    FROM products p
    JOIN categories c ON p.category_id = c.id
    LIMIT ? OFFSET ?;
  `;

  db.query(query, [limit, offset], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
};

exports.getById = (req, res) => {
  db.query('SELECT * FROM products WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result[0]);
  });
};

exports.create = (req, res) => {
  const { name, category_id } = req.body;
  db.query('INSERT INTO products (name, category_id) VALUES (?, ?)', [name, category_id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ id: result.insertId, name, category_id });
  });
};

exports.update = (req, res) => {
  const { name, category_id } = req.body;
  db.query('UPDATE products SET name = ?, category_id = ? WHERE id = ?', [name, category_id, req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.send({ id: req.params.id, name, category_id });
  });
};

exports.delete = (req, res) => {
  db.query('DELETE FROM products WHERE id = ?', [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.send({ deleted: true });
  });
};
