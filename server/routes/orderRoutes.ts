import { Router } from 'express';
import {
  createOrder,
  getUserOrders, 
  getOrder,
  updateOrderStatus,
  getAllOrders,  
  getOrderLocation
} from '../controllers/orderController.js'; 
import  auth  from '../middleware/auth.js'; 
import  admin  from '../middleware/admin.js'; 

const orderRouter = Router();

// Base Route: /api/orders
orderRouter.post( '/',auth, createOrder)     
  orderRouter.get('/',auth, getUserOrders);    

// Admin Route: /api/orders/all
orderRouter.get( '/all',auth, admin, getAllOrders); 

// Specific Order Management Routes
orderRouter.get('/:id', auth, getOrder);        

orderRouter.put('/:id/status', auth, admin, updateOrderStatus); 

orderRouter.get('/:id/location', auth, getOrderLocation); 

export default orderRouter;