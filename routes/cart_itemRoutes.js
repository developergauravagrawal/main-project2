import express from 'express';
import db from '../dbConnection.js';
import { cartItemSchema, cartItemIdSchema } from '../schema/cart_item.schema.js';
import { cartItemValidateBody, cartItemValidateParams } from '../middleware/cart_item.validate.js';

const cart_itemsRoutes = express.Router();

cart_itemsRoutes.get('/cart_items', (req, res) => {
    const sql = "SELECT * FROM cart_items";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cart_itemsRoutes.get('/cart_items/:id', cartItemValidateParams(cartItemSchema), (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM cart_items WHERE cart_item_id = ?";
    db.query(sql, id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Item not found" });
        res.send(result[0]);
    });
});

cart_itemsRoutes.post('/cart_items', cartItemValidateBody(cartItemSchema), (req, res) => {
    const { cart_id, product_id, quantity, price } = req.body;
    const sql = "INSERT INTO cart_items (cart_id, product_id, quantity, price) VALUES (?, ?, ?, ?)";
    db.query(sql, [cart_id, product_id, quantity, price], (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Item added", id: result.insertId });
    });
}); 

cart_itemsRoutes.put('/cart_items/:id', cartItemValidateBody(cartItemSchema), cartItemValidateParams(cartItemIdSchema), (req, res) => {
    const id = req.params.id;
    const { cart_id, product_id, quantity, price } = req.body;
    const sql = "UPDATE cart_items SET cart_id = ?, product_id = ?, quantity = ?, price = ? WHERE cart_item_id = ?";
    db.query(sql, [cart_id, product_id, quantity, price, id], (err, result) => { 
       if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Item updated" });
        });
    }
);

cart_itemsRoutes.delete('/cart_items/:id', cartItemValidateParams(cartItemIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM cart_items WHERE cart_item_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Item deleted" });
    });
});

export default cart_itemsRoutes;
