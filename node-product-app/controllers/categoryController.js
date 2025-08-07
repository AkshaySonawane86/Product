const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM categories', (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
};

exports.getById = (req, res) => {
  db.query('SELECT * FROM categories WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result[0]);
  });
};

exports.create = (req, res) => {
  db.query('INSERT INTO categories (name) VALUES (?)', [req.body.name], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ id: result.insertId, name: req.body.name });
  });
};

exports.update = (req, res) => {
  db.query('UPDATE categories SET name = ? WHERE id = ?', [req.body.name, req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.send({ id: req.params.id, name: req.body.name });
  });
};

exports.delete = (req, res) => {
  db.query('DELETE FROM categories WHERE id = ?', [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.send({ deleted: true });
  });
};
