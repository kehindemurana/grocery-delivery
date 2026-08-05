import { Router } from 'express';
import {
  createOrder,
  getUserOrders,
  getAllOrders,
  getOrders,
  updateOrderStatus,
  getAllOrderLocation,
} from '../controllers/orderController.js'; // Adjust path to match your folder structure
import { admin, protect } from '../middleware/auth.js';

// If you have authentication/admin middleware, import them here:
// import { authenticateUser, authorizeAdmin } from '../middleware/auth.js';

const orderRouter = Router();

// ==========================================
// Order Routes
// ==========================================

// POST /api/orders -> Create a new order
orderRouter.post('/',protect, createOrder);

// GET /api/orders -> Get all orders for the authenticated user (supports ?status= query filter)
orderRouter.get('/',protect, getUserOrders);

// GET /api/orders/all -> Get all orders (Admin route)
// Note: Must be placed BEFORE dynamic routes like '/:id' to avoid path collision
orderRouter.get('/all',protect,admin, getAllOrders);

// GET /api/orders/:id -> Get a single order by ID
orderRouter.get('/:id',protect,admin, getOrders);

// GET /api/orders/:id/location -> Get live location & status for a single order
orderRouter.get('/:id/location',protect, getAllOrderLocation);

// PATCH /api/orders/:id/status -> Update status & append history for an order
orderRouter.patch('/:id/status',protect,admin, updateOrderStatus);

export default orderRouter;