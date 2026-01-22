import express from 'express';
import db from '../dbConnection.js';
import { productSchema } from '../schema/product.schema.js';

const productRoutes = express.Router();

productRoutes.get('/products', (req, res) => {
    const sql = "SELECT * FROM products";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

productRoutes.get('/products/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM products WHERE product_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

productRoutes.post('/products', (req, res) => {
    const { product_name, description, price, stock, created_at } = req.body;
    const sql = "INSERT INTO products (product_name, description, price, stock, created_at) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [product_name, description, price, stock, created_at], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

productRoutes.put('/products/:id', (req, res) => {
    const id = req.params.id;
    const { product_name, description, price, stock, created_at } = req.body;
    const sql = "UPDATE products SET product_name = ?, description = ?, price = ?, stock = ?, created_at = ? WHERE product_id = ?";
    db.query(sql, [product_name, description, price, stock, created_at, id], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

productRoutes.delete('/products/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM products WHERE product_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

export default productRoutes;
