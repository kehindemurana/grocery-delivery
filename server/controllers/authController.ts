import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js'; // Adjust this path to where your exported prisma instance lives

// Global Helper: Check if user is admin
const getAdminStatus = (email: string | null | undefined): boolean => {
  if (!email) return false;
  const adminEmailsString = process.env.ADMIN_EMAILS || '';
  const adminEmails = adminEmailsString.toLowerCase().split(',').map(e => e.trim());
  return adminEmails.includes(email.toLowerCase());
};

// Register
// POST /api/auth/register
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, name, password } = req.body;

    // 1. Basic validation
    if (!name || !email || !password) {
      res.status(400).json({ message: 'Please provide all fields.' });
      return;
    }

    // 2. Check if user already exists based on your schema's @unique attribute
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      res.status(400).json({ message: 'A user with this email already exists.' });
      return;
    }

    // 3. Hash the user password securely
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 4. Create the user record matching your schema structure
    const newUser = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        name, // optional string?
        password: hashedPassword,
      },
      // Select fields to return so we don't leak the hashed password string back to the client
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      }
    });

    // 5. Generate a JWT token for immediate session login
    const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_key';
    const generateToken = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      jwtSecret,
      { expiresIn: '30d' } 
    );

    // 6. Check if user is admin using the global function
    const isAdmin = getAdminStatus(newUser.email);

    // 7. Return successful payload response
    res.status(201).json({
      message: 'User registered successfully!',
      user: {
        ...newUser,
        isAdmin, // Combines the user data with their admin status safely
      },
      generateToken,
    });

  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Internal server error occurred during registration.' });
  }
};

// Login
// POST /api/auth/login
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // 1. Basic validation
    if (!email || !password) {
      res.status(400).json({ message: 'Please provide both email and password.' });
      return;
    }

    // 2. Fetch the user and include their relations
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: { addresses: true }
    });

    if (!user) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    // 3. Verify password match
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    // 4. Check if user is admin using the global helper function
    const isAdmin = getAdminStatus(user.email);

    // 5. Generate the JWT token (Created first, before passing it below)
    const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_key';
    const token = jwt.sign(
      { userId: user.id, email: user.email, isAdmin },
      jwtSecret,
      { expiresIn: '30d' }
    );

    // 6. Strip the sensitive hashed password string before sending the response
    const { password: _, ...userWithoutPassword } = user;

    // 7. Return successful payload response
    res.status(200).json({
      message: 'Logged in successfully!',
      user: {
        ...userWithoutPassword,
        isAdmin,
      },
      token,
    });

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Internal server error occurred during login.' });
  }
};