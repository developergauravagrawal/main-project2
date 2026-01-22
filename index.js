import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cardRoutes from './routes/cardRoutes.js';
import cart_itemsRoutes from './routes/cart_itemRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import payment_methodRoutes from './routes/payment_methodRoutes.js';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import refundRoutes from './routes/refundRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import webhook_logRoutes from './routes/webhook_logRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/cards', cardRoutes);
app.use('/cart_items', cart_itemsRoutes);
app.use('/carts', cartRoutes);
app.use('/orders', orderRoutes);
app.use('/payment_methods', payment_methodRoutes);
app.use('/products', productRoutes);
app.use('/users', userRoutes);
app.use('/refunds', refundRoutes);
app.use('/transactions', transactionRoutes);
app.use('/webhook_logs', webhook_logRoutes);

const PORT = process.env.PORT || 13000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});