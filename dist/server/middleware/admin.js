import { prisma } from "../config/prisma.js";
export const admin = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. No user ID found.",
            });
        }
        // 1. Fetch user from DB
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { email: true },
        });
        if (!user || !user.email) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }
        // 2. Verify admin email against environment variables
        const adminEmails = process.env.ADMIN_EMAILS
            ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim().toLowerCase())
            : [];
        const isAdmin = adminEmails.includes(user.email.toLowerCase());
        if (!isAdmin) {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin rights required.",
            });
        }
        // 3. User is an admin -> pass to the next handler
        return next();
    }
    catch (error) {
        console.error("Error in admin middleware:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error during admin check.",
        });
    }
};
