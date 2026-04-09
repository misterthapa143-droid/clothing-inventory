const express = require('express');
const router = express.Router();
const db = require('../database');

/**
 * @api {get} /products Get all products
 * @apiName GetProducts
 * @apiGroup Products
 */
router.get('/', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

/**
 * @api {get} /products/:id Get single product
 * @apiName GetProduct
 * @apiGroup Products
 */
router.get('/:id', (req, res) => {
    db.get("SELECT * FROM products WHERE id = ?", [req.params.id], (err, row) => {
        if (err) return res.status(500).json(err);
        res.json(row);
    });
});

/**
 * @api {post} /products Create product
 * @apiName CreateProduct
 * @apiGroup Products
 */
router.post('/', (req, res) => {
    const { name, category, price, stock } = req.body;

    db.run(
        "INSERT INTO products (name, category, price, stock) VALUES (?, ?, ?, ?)",
        [name, category, price, stock],
        function(err) {
            if (err) return res.status(500).json(err);
            res.json({ id: this.lastID });
        }
    );
});

/**
 * @api {put} /products/:id Update product
 * @apiName UpdateProduct
 * @apiGroup Products
 */
router.put('/:id', (req, res) => {
    const { name, category, price, stock } = req.body;

    db.run(
        "UPDATE products SET name=?, category=?, price=?, stock=? WHERE id=?",
        [name, category, price, stock, req.params.id],
        function(err) {
            if (err) return res.status(500).json(err);
            res.json({ updated: this.changes });
        }
    );
});

/**
 * @api {delete} /products/:id Delete product
 * @apiName DeleteProduct
 * @apiGroup Products
 */
router.delete('/:id', (req, res) => {
    db.run("DELETE FROM products WHERE id=?", req.params.id, function(err) {
        if (err) return res.status(500).json(err);
        res.json({ deleted: this.changes });
    });
});

module.exports = router;
router.delete('/:id', (req, res) => {
    db.run("DELETE FROM products WHERE id=?", req.params.id, function(err) {
        if (err) return res.status(500).json(err);
        res.json({ deleted: this.changes });
    });
});

module.exports = router;