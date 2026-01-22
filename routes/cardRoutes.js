import express from 'express';
import db from '../dbConnection.js';
import { cardSchema } from '../schema/card.schema.js';

const cardRoutes = express.Router();

cardRoutes.get('/cards',(req, res) => {
    const sql = "SELECT * FROM cards";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });

    cardRoutes.get('/cards/:id', (req, res) => {
        const id = req.params.id;
        const sql = "SELECT * FROM cards WHERE id = ?";
        db.query(sql, id, (err, result) => { if (err) throw err;
            res.send(result);
        });
    });

    cardRoutes.post('/cards', (req, res) => {
        const { user_id, card_type, card_number,expiry_date, holder_name, card_token } = req.body;
        const sql = "INSERT INTO cards (user_id, card_type, card_number,expiry_date, holder_name, card_token) VALUES (?, ?, ?, ?, ?, ?)";
        db.query(sql, [title, description], (err, result) => { if (err) throw err;
            res.send(result);
        });
    });

    cardRoutes.put('/cards/:id', (req, res) => {
        const id = req.params.id;
        const { user_id, card_type, card_number,expiry_date, holder_name, card_token} = req.body;
        const sql = "UPDATE cards SET user_id = ?, card_type = ?, card_number = ?,expiry_date = ?, holder_name = ?, card_token = ?, description = ? WHERE card_id = ?";
        db.query(sql, [user_id, card_type, card_number,expiry_date, holder_name, card_token, card_id], (err, result) => { if (err) throw err;            
            res.send(result);
        });
    });
// delete card by id
    cardRoutes.delete('/cards/:id', (req, res) => {
        const id = req.params.id;
        const sql = "DELETE FROM cards WHERE card_id = ?";
        db.query(sql, id, (err, result) => { if (err) throw err;
            res.send(result);
        });
    });
});

export default cardRoutes;