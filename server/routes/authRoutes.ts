import express from "express";
import { register, login } from "../controllers/authController.js"; 


const authRouter = express.Router();

// Route: POST /api/auth/register
authRouter.post("/register", register);

// Route: POST /api/auth/login
authRouter.post("/login", login);

export default authRouter;