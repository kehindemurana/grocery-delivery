import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";
import authRouter from './routes/authRoutes.js';
import productRouter from './routes/productRoutes.js';
import uploadRouter from './routes/uploadRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 5000;
// Middleware to parse incoming JSON bodies
app.use(express.json());
app.use(cors());
// Basic GET route
app.get('/', (req, res) => {
    res.json({ message: 'Server is Live!' });
});
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    res.status(201).json({
        status: 'success',
        data: { name, email }
    });
});
app.use("/api/auth", authRouter);
app.use("/api/product", productRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/order", orderRouter);
app.use("/api/inngest", serve({ client: inngest, functions }));
//  Global Error Handling
app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({ message: error.message });
});
app.listen(port, () => {
    console.log(`⚡️[server]: Server is running at http://localhost:${port}`);
});
