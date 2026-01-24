import express from 'express';
import db from '../dbConnection.js';
import { orderSchema, orderIdSchema } from '../schema/order.schema.js';
import { orderValidateBody, orderValidateParams } from '../middleware/order.validate.js';

const orderRoutes = express.Router();

orderRoutes.get('/orders', (req, res) => {
    const sql = "SELECT * FROM orders";
    db.query(sql, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
});

orderRoutes.get('/orders/:id', orderValidateParams(orderIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM orders WHERE order_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Order not found" });
        res.send(result[0]);
    });
});

orderRoutes.post('/orders', orderValidateBody(orderSchema), (req, res) => {
    const { user_id, cart_id, transaction_id, order_amount, order_status, create_at } = req.body;
   const dateToInsert = create_at || new Date();
    const sql = "INSERT INTO orders (user_id, cart_id, transaction_id, order_amount, order_status, create_at) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [user_id, cart_id, transaction_id, order_amount, order_status, dateToInsert], (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Order created", id: result.insertId });
    });
});

orderRoutes.put('/orders/:id', orderValidateParams(orderIdSchema), orderValidateBody(orderSchema), (req, res) => {
    const id = req.params.id;
    const { user_id, cart_id, transaction_id, order_amount, order_status } = req.body;
    const sql = "UPDATE orders SET user_id = ?, cart_id = ?, transaction_id = ?, order_amount = ?, order_status = ? WHERE order_id = ?";
    db.query(sql, [user_id, cart_id, transaction_id, order_amount, order_status, id], (err, result) => {
         if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Order updated" });
    });
});

orderRoutes.delete('/orders/:id', orderValidateParams(orderIdSchema),(req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM orders WHERE order_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Order deleted" });
    });
});

export default orderRoutes;

