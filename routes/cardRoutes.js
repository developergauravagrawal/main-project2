import express from 'express';
import db from '../dbConnection.js';
import { cardSchema } from '../schema/card.schema.js';
import { cardValidate } from '../middleware/card.validate.js';

const cardRoutes = express.Router();

// GET ALL CARDS ---
cardRoutes.get('/cards', (req, res) => {
    const sql = "SELECT * FROM cards";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.send(result);
    });
});

// GET SINGLE CARD ---
cardRoutes.get('/cards/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM cards WHERE card_id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Card not found" });
        res.send(result[0]);
    });
});

// CREATE CARD (POST) ---
// We add 'validate(cardSchema)' here to protect the route
cardRoutes.post('/cards', cardValidate(cardSchema), (req, res) => {
    // Destructure the body (verified by middleware)
    const { user_id, card_type, card_number, expiry_date, holder_name, card_token } = req.body;

    const sql = `INSERT INTO cards 
                 (user_id, card_type, card_number, expiry_date, holder_name, card_token) 
                 VALUES (?, ?, ?, ?, ?, ?)`;

    const values = [user_id, card_type, card_number, expiry_date, holder_name, card_token];

    db.query(sql, values, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Card created successfully", id: result.insertId });
    });
});

// --- 4. UPDATE CARD (PUT) ---
cardRoutes.put('/cards/:id', cardValidate(cardSchema), (req, res) => {
    const id = req.params.id;
    const { user_id, card_type, card_number, expiry_date, holder_name, card_token } = req.body;

    const sql = `UPDATE cards SET 
                 user_id = ?, card_type = ?, card_number = ?, 
                 expiry_date = ?, holder_name = ?, card_token = ? 
                 WHERE card_id = ?`;

    const values = [user_id, card_type, card_number, expiry_date, holder_name, card_token, id];

    db.query(sql, values, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Card updated successfully" });
    });
});

// --- 5. DELETE CARD ---
cardRoutes.delete('/cards/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM cards WHERE card_id = ?";
    
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Card deleted successfully" });
    });
});

export default cardRoutes;
