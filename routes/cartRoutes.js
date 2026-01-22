import express from 'express';
import db from '../dbConnection.js';
import { cartSchema } from '../schema/cart.schemas.js';

const cartRoutes = express.Router();

cartRoutes.get('/carts', (req, res) => {
    const sql = "SELECT * FROM carts";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cartRoutes.get('/carts/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM carts WHERE cart_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cartRoutes.post('/carts', (req, res) => {
    const { user_id } = req.body;
    const sql = "INSERT INTO carts (user_id, created_at) VALUES (?, ?)";
    db.query(sql, [user_id, create_at], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cartRoutes.put('/carts/:id', (req, res) => {
    const id = req.params.id;
    const { user_id } = req.body;
    const sql = "UPDATE carts SET user_id = ?, created_at = ? WHERE cart_id = ?";
    db.query(sql, [user_id, create_at, id], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

cartRoutes.delete('/carts/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM carts WHERE cart_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

export default cartRoutes;
