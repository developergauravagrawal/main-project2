import express from 'express';
import db from '../dbConnection.js';
import { refundSchema , refundIdSchema } from '../schema/refund.schema.js';
import refundValidate  from '../middleware/refund.validate.js';

const refundRoutes = express.Router();

refundRoutes.get('/refunds', (req, res) => {
    const sql = "SELECT * FROM refunds";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
}); 

refundRoutes.get('/refunds/:id', refundValidate(refundIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM refunds WHERE refund_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Refund not found" });
        res.send(result[0]);
    });
});

refundRoutes.post('/refunds', refundValidate(refundSchema), (req, res) => {
    const { transaction_id, refund_amount, refund_status, created_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "INSERT INTO refunds (transaction_id, refund_amount, refund_status, created_at) VALUES (?, ?, ?, ?)";
    db.query(sql, [transaction_id, refund_amount, refund_status, dateToInsert], (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
});

refundRoutes.put('/refunds/:id', refundValidate(refundSchema), (req, res) => {
    const id = req.params.id;
    const { transaction_id, refund_amount, refund_status, created_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "UPDATE refunds SET transaction_id = ?, refund_amount = ?, refund_status = ?, created_at = ? WHERE refund_id = ?";
    db.query(sql, [transaction_id, refund_amount, refund_status, dateToInsert, id], (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
});

refundRoutes.delete('/refunds/:id', refundValidate(refundIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM refunds WHERE refund_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
});

export default refundRoutes;