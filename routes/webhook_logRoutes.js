import express from 'express';
import db from '../dbConnection.js';
import { webhookLogSchema } from '../schema/webhook_log.schema.js';

const webhook_logRoutes = express.Router();

webhook_logRoutes.get('/webhook_logs', (req, res) => {
    const sql = "SELECT * FROM webhook_logs";
    db.query(sql, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

webhook_logRoutes.get('/webhook_logs/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM webhook_logs WHERE webhook_log_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

webhook_logRoutes.post('/webhook_logs', (req, res) => {
    const { event_type, payload, received_at } = req.body;
    const sql = "INSERT INTO webhook_logs (event_type, payload, received_at) VALUES (?, ?, ?)";
    db.query(sql, [event_type, payload, received_at], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

webhook_logRoutes.put('/webhook_logs/:id', (req, res) => {
    const id = req.params.id;
    const { event_type, payload, received_at } = req.body;
    const sql = "UPDATE webhook_logs SET event_type = ?, payload = ?, received_at = ? WHERE webhook_log_id = ?";
    db.query(sql, [event_type, payload, received_at, id], (err, result) => { if (err) throw err;
        res.send(result);
    });
});

webhook_logRoutes.delete('/webhook_logs/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM webhook_logs WHERE webhook_log_id = ?";
    db.query(sql, id, (err, result) => { if (err) throw err;
        res.send(result);
    });
});

export default webhook_logRoutes;