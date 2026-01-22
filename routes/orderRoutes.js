import express from 'express';
import db from '../dbConnection.js';
import { orderSchema } from '../schema/order.schema.js';

const orderRoutes = express.Router();

orderRoutes.get('/orders', (req, res) => {
    const sql = "SELECT * FROM orders";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

orderRoutes.get('/orders/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM orders WHERE order_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

orderRoutes.post('/orders', (req, res) => {
    const { user_id, cart_id, transaction_id, order_amount, order_status, create_at } = req.body;
   const dateToInsert = create_at || new Date();
    const sql = "INSERT INTO orders (user_id, cart_id, transaction_id, order_amount, order_status, create_at) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [user_id, cart_id, transaction_id, order_amount, order_status, dateToInsert], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

orderRoutes.put('/orders/:id', (req, res) => {
    const id = req.params.id;
    const { user_id, cart_id, transaction_id, order_amount, order_status } = req.body;
    const sql = "UPDATE orders SET user_id = ?, cart_id = ?, transaction_id = ?, order_amount = ?, order_status = ? WHERE order_id = ?";
    db.query(sql, [user_id, cart_id, transaction_id, order_amount, order_status, id], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

orderRoutes.delete('/orders/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM orders WHERE order_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

export default orderRoutes;