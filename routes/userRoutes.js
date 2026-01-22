import express from 'express';
import db from '../dbConnection.js';
import jwt from 'jsonwebtoken';
import { userSignupSchema, userLoginSchema } from '../schema/user.schema.js';
import { userValidate } from '../middleware/user.validate.js';

const userRoutes = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

/* signup */
userRoutes.post('/signup', userValidate(userSignupSchema), (req, res) => {
    const validation = userSignupSchema.safeParse(req.body);
    if (!validation.success) {
        return res.status(400).json({ error: validation.error.message });
    }
    const { name, phone, email, password, created_at } = req.body;
    const dateToInsert = created_at || new Date();
    const sql = "INSERT INTO users (name, phone, email, password, created_at) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [name, phone, email, password, dateToInsert], (err, result) => { 
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ error: 'User already exists' });
            }
            return res.status(500).json({ error: "Database error" });
        }
        res.status(201).json({ message: "User registered successfully" });
    });  

});

/* login */
userRoutes.post('/login', userValidate(userLoginSchema), (req, res) => {
    const validation = userLoginSchema.safeParse(req.body);
    if (!validation.success) {
        return res.status(400).json({ error: validation.error.issues });
    }
    const { email, password } = validation.data;
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, data) => { 
        if (err) return res.status(500).json({ error: "Database error" });
        if (data.length === 0) {
            return res.status(401).json({ error: "Invalid email or password" });
        }
        const user = data[0];
        const token = jwt.sign({ user_id: user.user_email }, JWT_SECRET, { expiresIn: '1h'});
        const {password : _, userData}= user;
        res.json({ message: "Login successful", token: token, user: userData });
    });
});
export default userRoutes;