import express from 'express';
import db from '../dbConnection.js';
import { createPaymentMethodSchema, paymentMethodIdSchema, updatePaymentMethodSchema  } from '../schema/payment_method.schema.js';
import paymentMethodValidate from '../middleware/payment_method.validate.js';

const payment_methodRoutes = express.Router();

payment_methodRoutes.get('/payment_methods', (req, res) => {
    const sql = "SELECT * FROM payment_methods";
    db.query(sql, (err, result) => { 
        if (err) return res.status(500).send(err); // Better error handling
        res.send(result);
    });
});

payment_methodRoutes.get('/payment_methods/:id', paymentMethodValidate(paymentMethodIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM payment_methods WHERE payment_method_id = ?";
    db.query(sql, id, (err, result) => { 
       if (err) return res.status(500).send(err);
        res.send(result);
    });
});

payment_methodRoutes.post('/payment_methods', paymentMethodValidate(createPaymentMethodSchema), (req, res) => {
    const { method_name } = req.body;
    const sql = "INSERT INTO payment_methods (method_name) VALUES (?)";
    db.query(sql, [method_name], (err, result) => {
         if (err) return res.status(500).send(err);
        res.send(result);
    });
});

payment_methodRoutes.put('/payment_methods/:id', paymentMethodValidate(updatePaymentMethodSchema), (req, res) => {
    const id = req.params.id;
    const { method_name } = req.body;
    const sql = "UPDATE payment_methods SET method_name = ? WHERE payment_method_id = ?";
    db.query(sql, [method_name, id], (err, result) => { 
       if (err) return res.status(500).send(err);
        res.send(result);
    });
});

payment_methodRoutes.delete('/payment_methods/:id', paymentMethodValidate(paymentMethodIdSchema), (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM payment_methods WHERE payment_method_id = ?";
    db.query(sql, id, (err, result) => { 
       if (err) return res.status(500).send(err);
        res.send(result);
    });
});

export default payment_methodRoutes;
