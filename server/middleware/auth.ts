import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";

// 1. Extend the Express Request type globally
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        name: string | null;
        email: string;
        phone: string | null;
        avatar: string | null;
        isAdmin: boolean;
      };
    }
  }
}

// Helper function to check admin status
const getAdminStatus = (email: string | null | undefined): boolean => {
  if (!email) return false;
  const adminEmails = process.env.ADMIN_EMAILS
    ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim().toLowerCase())
    : [];
  return adminEmails.includes(email.toLowerCase());
};

interface DecodedToken {
  id: string;
  iat?: number;
  exp?: number;
}

/**
 * Middleware to protect routes (Authentication)
 */
export const protect = async (
  req: Request, // 👈 Uses standard Request now!
  res: Response,
  next: NextFunction
) => {
  let token: string | undefined;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET as string
      ) as DecodedToken;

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
    } catch (error) {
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
export const admin = (req: Request, res: Response, next: NextFunction) => {
  if (req.user && req.user.isAdmin) {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "Access denied. Admin rights required.",
  });
};