import express from 'express';
import db from '../dbConnection.js';
import { date } from 'zod'; 
import { transactionSchemaBody, transactionIdSchema } from '../schema/transaction.schema.js';
import transactionValidate  from '../middleware/transaction.validate.js';

const transactionRoutes = express.Router();

transactionRoutes.get('/transactions', (req, res) => {
    const sql = "SELECT * FROM transactions";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
}); 

transactionRoutes.get('/transactions/:id', transactionValidate(transactionIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM transactions WHERE transaction_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Transaction not found" });
        res.send(result[0]);
    });
});

transactionRoutes.post('/transactions', transactionValidate(transactionSchemaBody), (req, res) => {
    const { user_id, method_id, amount, currency, status, transaction_ref, create_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "INSERT INTO transactions (user_id, method_id, amount, currency, status, transaction_ref created_at) VALUES (?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [user_id, method_id, amount, currency, status, transaction_ref, dateToInsert], (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Transaction created", id: result.insertId });
    });
});

transactionRoutes.put('/transactions/:id', transactionValidate(transactionSchemaBody), (req, res) => {
    const id = req.params.id;
    const { user_id, method_id, amount, currency, status, transaction_ref, create_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "UPDATE transactions SET user_id = ?, method_id = ?, amount = ?, currency = ?, status = ?, transaction_ref = ?, created_at = ? WHERE transaction_id = ?";
    db.query(sql, [user_id, method_id, amount, currency, status, transaction_ref, dateToInsert, id], (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Transaction updated" });
    });
});

transactionRoutes.delete('/transactions/:id', transactionValidate(transactionIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM transactions WHERE transaction_id = ?";
    db.query(sql, id, (err, result) => { 
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Transaction deleted" });
    });
});

export default transactionRoutes;