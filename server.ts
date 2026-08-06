import express, { Express, Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import cors from "cors";
import authRouter from './routes/authRoutes.js';
import productRouter from './routes/productRoutes.js';
import uploadRouter from './routes/uploadRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 5000;

// Core Middleware
app.use(express.json());
app.use(cors());

// Health Check Route
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Server is Live!' });
});

// Example POST Route
interface UserInput {
  name: string;
  email: string;
}

app.post('/api/users', (req: Request<{}, {}, UserInput>, res: Response) => {
  const { name, email } = req.body;
  
  res.status(201).json({
    status: 'success',
    data: { name, email }
  });
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/product", productRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/order", orderRouter);
app.use("/api/inngest", serve({ client: inngest, functions }));

// Global Error Handling Middleware
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error(error);
  res.status(500).json({ message: error.message || 'Internal Server Error' });
});

// Guard app.listen so it only executes during local development
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`⚡️[server]: Server is running at http://localhost:${port}`);
  });
}

export default app;