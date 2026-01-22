import express from 'express';
import db from '../dbConnection.js';
import { date } from 'zod'; 
import { transactionSchema } from '../schema/transaction.schema.js';

const transactionRoutes = express.Router();

transactionRoutes.get('/transactions', (req, res) => {
    const sql = "SELECT * FROM transactions";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
}); 

transactionRoutes.get('/transactions/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM transactions WHERE transaction_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

transactionRoutes.post('/transactions', (req, res) => {
    const { user_id, method_id, amount, currency, status, transaction_ref, create_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "INSERT INTO transactions (user_id, method_id, amount, currency, status, transaction_ref created_at) VALUES (?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [user_id, method_id, amount, currency, status, transaction_ref, dateToInsert], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

transactionRoutes.put('/transactions/:id', (req, res) => {
    const id = req.params.id;
    const { user_id, method_id, amount, currency, status, transaction_ref, create_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "UPDATE transactions SET user_id = ?, method_id = ?, amount = ?, currency = ?, status = ?, transaction_ref = ?, created_at = ? WHERE transaction_id = ?";
    db.query(sql, [user_id, method_id, amount, currency, status, transaction_ref, dateToInsert, id], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

transactionRoutes.delete('/transactions/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM transactions WHERE transaction_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

export default transactionRoutes;