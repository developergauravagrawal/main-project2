import express from 'express';
import db from '../dbConnection.js';
import { refundSchema } from '../schema/refund.schema.js';

const refundRoutes = express.Router();

refundRoutes.get('/refunds', (req, res) => {
    const sql = "SELECT * FROM refunds";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
}); 

refundRoutes.get('/refunds/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM refunds WHERE refund_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

refundRoutes.post('/refunds', (req, res) => {
    const { transaction_id, refund_amount, refund_status, created_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "INSERT INTO refunds (transaction_id, refund_amount, refund_status, created_at) VALUES (?, ?, ?, ?)";
    db.query(sql, [transaction_id, refund_amount, refund_status, dateToInsert], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

refundRoutes.put('/refunds/:id', (req, res) => {
    const id = req.params.id;
    const { transaction_id, refund_amount, refund_status, created_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "UPDATE refunds SET transaction_id = ?, refund_amount = ?, refund_status = ?, created_at = ? WHERE refund_id = ?";
    db.query(sql, [transaction_id, refund_amount, refund_status, dateToInsert, id], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

refundRoutes.delete('/refunds/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM refunds WHERE refund_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

export default refundRoutes;