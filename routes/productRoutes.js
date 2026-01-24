import express from 'express';
import db from '../dbConnection.js';
import { productSchemaBody, productIdSchema } from '../schema/product.schema.js';
import productValidate  from '../middleware/product.validate.js';

const productRoutes = express.Router();

productRoutes.get('/products', (req, res) => {
    const sql = "SELECT * FROM products";
    db.query(sql, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
});

productRoutes.get('/products/:id', productValidate(productIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM products WHERE product_id = ?";
    db.query(sql, id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Product not found" });
        res.send(result[0]);
    });
});

productRoutes.post('/products', productValidate(productSchemaBody), (req, res) => {
    const { product_name, description, price, stock, created_at } = req.body;
    const sql = "INSERT INTO products (product_name, description, price, stock, created_at) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [product_name, description, price, stock, created_at], (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Product added", id: result.insertId });
    });
});

productRoutes.put('/products/:id', productValidate(productSchemaBody), (req, res) => {
    const id = req.params.id;
    const { product_name, description, price, stock, created_at } = req.body;
    const sql = "UPDATE products SET product_name = ?, description = ?, price = ?, stock = ?, created_at = ? WHERE product_id = ?";
    db.query(sql, [product_name, description, price, stock, created_at, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Product updated" });
    });
});

productRoutes.delete('/products/:id', productValidate(productIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM products WHERE product_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Product deleted" });
    });
});

export default productRoutes;
