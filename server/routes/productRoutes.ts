import express from "express";
import {
    getFlashDeals,
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/auth.js";

const productRouter = express.Router();

// ==========================================
// Public Routes (Accessible by Anyone)
// ==========================================


productRouter.get("/flash-deals", getFlashDeals);
// GET /api/products - Fetch all products (supports filtering, sorting, pagination)
productRouter.get("/", getProducts);

// GET /api/products/:id - Fetch a single product by ID
productRouter.get("/:id", getProduct);

// ==========================================
// Protected Admin Routes (Requires Auth + Admin)
// ==========================================

// POST /api/products - Create a new product
productRouter.post("/", protect, admin, createProduct);

// PUT /api/products/:id - Update an existing product
productRouter.put("/:id", protect, admin, updateProduct);

// DELETE /api/products/:id - Delete a product
productRouter.delete("/:id", protect, admin, deleteProduct);

export default productRouter;