import express, { Request, Response } from 'express';
import 'dotenv/config';
import cors from 'cors'
import authRouter from './routes/authRoutes.js';
import productRouter from './routes/productRoutes.js';
import uploadRouter from 'routes/uploadRoutes.js';
import orderRouter from 'routes/orderRoutes.js';
import { serve } from "inngest/express";
import { inngest, functions } from "./src/inngest"
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies so only admin has the priviledge to create, update and delete products
app.use(cors())
app.use(express.json());

// Error handling
app.use((error: any, req: Request, res: Response, next: NextFunction)=>{
  console.error(error)
  res.status(500).json({message:error.message})
  
})

// A basic GET route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript with Express!');
});
app.use('/api/auth', authRouter)
app.use('/api/products, productRouter')
app.use('/api/upload', uploadRouter)
app.use('/api/orders', orderRouter)
app.use("/api/inngest", serve({ client: inngest, functions }));
// Start the server
app.listen(PORT, () => {
  console.log(`⚡️[server]: Server is running at http://localhost:${PORT}`);
});