import express from 'express';
import db from '../dbConnection.js';
import { cartItemSchema } from '../schema/cart_item.schema.js';

const cart_itemsRoutes = express.Router();

cart_itemsRoutes.get('/cart_items', (req, res) => {
    const sql = "SELECT * FROM cart_items";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cart_itemsRoutes.get('/cart_items/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM cart_items WHERE cart_item_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cart_itemsRoutes.post('/cart_items', (req, res) => {
    const { cart_id, product_id, quantity, price } = req.body;
    const sql = "INSERT INTO cart_items (cart_id, product_id, quantity, price) VALUES (?, ?, ?, ?)";
    db.query(sql, [cart_id, product_id, quantity, price], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cart_itemsRoutes.put('/cart_items/:id', (req, res) => {
    const id = req.params.id;
    const { cart_id, product_id, quantity, price } = req.body;
    const sql = "UPDATE cart_items SET cart_id = ?, product_id = ?, quantity = ?, price = ? WHERE cart_item_id = ?";
    db.query(sql, [cart_id, product_id, quantity, price, id], (err, result) => { if (err) throw err;            
        res.send(result);
    });
});

cart_itemsRoutes.delete('/cart_items/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM cart_items WHERE cart_item_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

export default cart_itemsRoutes;