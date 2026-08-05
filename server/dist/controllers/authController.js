import { prisma } from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
// Register
// POST /api/auth/register
// Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};
const getAdminStatus = (email) => {
    if (!email)
        return false;
    const adminEmails = process.env.ADMIN_EMAILS ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim().toLowerCase()) : [];
    return adminEmails.includes(email.toLowerCase());
};
export const register = async (req, res) => {
    try {
        const { name, email, password, phone, avatar } = req.body;
        // 1. Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Pls provide all fields.'
            });
        }
        // 2. Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'A user with this email already exists.'
            });
        }
        // 3. Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        // 4. Create the new user in the database
        const user = await prisma.user.create({
            data: {
                name: name || null,
                email: email.toLowerCase(),
                password: hashedPassword,
                phone: phone || "",
                avatar: avatar || "",
            },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                avatar: true,
                createdAt: true,
                updatedAt: true,
                // Excluding 'password' from the returned object for security
            },
        });
        const token = generateToken(user.id);
        const userData = { ...user };
        delete userData.password;
        userData.isAdmin = getAdminStatus(userData.email);
        // 5. Send response
        return res.status(201).json({
            success: true,
            message: 'User registered successfully.',
            user: userData,
            token
        });
    }
    catch (error) {
        console.error('Error in register controller:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};
// Login
// POST /api/auth/login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        // 1. Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Pls provide all fields.'
            });
        }
        // 2. Check if user already exists
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase(), include: { addresses: true } },
        });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }
        const ismatch = await bcrypt.compare(password, user.password);
        if (ismatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        const token = generateToken(user.id);
        const userData = { ...user };
        delete userData.password;
        userData.isAdmin = getAdminStatus(userData.email);
        // 5. Send response
        return res.json({
            user: userData,
            token
        });
    }
    catch (error) {
        console.error('Error in register controller:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};
