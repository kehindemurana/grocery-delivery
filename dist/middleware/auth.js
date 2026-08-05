import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";
// Helper function to check admin status
const getAdminStatus = (email) => {
    if (!email)
        return false;
    const adminEmails = process.env.ADMIN_EMAILS
        ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim().toLowerCase())
        : [];
    return adminEmails.includes(email.toLowerCase());
};
/**
 * Middleware to protect routes (Authentication)
 */
export const protect = async (req, // 👈 Uses standard Request now!
res, next) => {
    let token;
    if (req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await prisma.user.findUnique({
                where: { id: decoded.id },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    avatar: true,
                },
            });
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found or authorization failed.",
                });
            }
            req.user = {
                ...user,
                isAdmin: getAdminStatus(user.email),
            };
            return next();
        }
        catch (error) {
            console.error("Token verification failed:", error);
            return res.status(401).json({
                success: false,
                message: "Not authorized, token invalid or expired.",
            });
        }
    }
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "No token provided, authorization failed.",
        });
    }
};
/**
 * Middleware to restrict access to Admins only
 */
export const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        return next();
    }
    return res.status(403).json({
        success: false,
        message: "Access denied. Admin rights required.",
    });
};
