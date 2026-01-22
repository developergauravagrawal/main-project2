import express from 'express';
import db from '../dbConnection.js';
import { cartSchema, cartIdSchema } from '../schema/cart.schemas.js';
import { cartValidateBody, cartValidateParams } from '../middleware/cart.validate.js';

const cartRoutes = express.Router();

cartRoutes.get('/carts', (req, res) => {
    const sql = "SELECT * FROM carts";
    db.query(sql, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
});

cartRoutes.get('/carts/:id', cartValidateParams(cartIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM carts WHERE cart_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Cart not found" });
        res.send(result[0]);
    });
});

cartRoutes.post('/carts', cartValidateBody(cartSchema), (req, res) => {
    const { user_id } = req.body;
    const sql = "INSERT INTO carts (user_id, created_at) VALUES (?, ?)";
    db.query(sql, [user_id, create_at], (err, result) => { 
       if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Cart created", id: result.insertId });
    });
});

cartRoutes.put('/carts/:id', cartValidateBody(cartSchema), cartValidateParams(cartIdSchema), (req, res) => {
    const id = req.params.id;
    const user_id = req.body.user_id;
    const created_at = req.body.created_at || new Date();
    const sql = "UPDATE carts SET user_id = ?, created_at = ? WHERE cart_id = ?";
    db.query(sql, [user_id, create_at, id], (err, result) => { 
       if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Cart updated" });
    });
});

cartRoutes.delete('/carts/:id', cartValidateParams(cartIdSchema),(req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM carts WHERE cart_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Cart deleted" });
    });
});

export default cartRoutes;
