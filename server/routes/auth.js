// server/routes/auth.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";

// Store for blacklisted tokens (in production, use Redis or a database)
const tokenBlacklist = new Set();

const router = express.Router();

router.get("/verifyme", verifyToken, async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
});

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    let existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User's email already exists." });

    existing = await User.findOne({ username });
    if (existing) return res.status(400).json({ message: "Username already exists." });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashedPassword });

    const accessToken = jwt.sign(
      { 
        id: user._id,
        username: user.username,
        email: user.email,
        type: 'access'
      }, 
      process.env.JWT_SECRET, 
      { expiresIn: "15m" }
    );

    // Create refresh token (returned to client to store in localStorage)
    const refreshToken = jwt.sign(
      {
        id: user._id,
        type: 'refresh'
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({ 
      user: { id: user._id, username, email }, 
      accessToken,
      refreshToken
    });
  } catch (err) {
    res.status(500).json({ message: "Server error " + err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    console.log("Login request body:", req.body);
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const accessToken = jwt.sign(
      { 
        id: user._id,
        username: user.username,
        email: user.email,
        type: 'access'
      }, 
      process.env.JWT_SECRET, 
      { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
      { id: user._id, type: 'refresh' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({ 
      user: { id: user._id, username: user.username, email }, 
      accessToken,
      refreshToken
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Refresh token endpoint (accepts refreshToken in body or cookie)
router.post('/refresh-token', async (req, res) => {
  try {
    const provided = req.body?.refreshToken || req.cookies?.refreshToken;
    if (!provided) return res.status(401).json({ message: 'Refresh token not found' });

    if (tokenBlacklist.has(provided)) {
      return res.status(401).json({ message: 'Token has been revoked' });
    }

    const decoded = jwt.verify(provided, process.env.JWT_SECRET);
    if (decoded.type !== 'refresh') return res.status(401).json({ message: 'Invalid token type' });

    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ message: 'User not found' });

    // Rotate refresh token: blacklist old, issue new
    tokenBlacklist.add(provided);

    const newAccessToken = jwt.sign({ id: user._id, username: user.username, email: user.email, type: 'access' }, process.env.JWT_SECRET, { expiresIn: '15m' });
    const newRefreshToken = jwt.sign({ id: user._id, type: 'refresh' }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ accessToken: newAccessToken, user: { id: user._id, username: user.username, email: user.email }, refreshToken: newRefreshToken });
  } catch (err) {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
});

// Logout endpoint
router.post('/logout', async (req, res) => {
  try {
    // Accept refresh token from body or cookie
    const provided = req.body?.refreshToken || req.cookies?.refreshToken;
    if (provided) {
      tokenBlacklist.add(provided);
    }

    return res.status(200).json({ message: 'Logged out successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error during logout ' + err.message });
  }
});

export default router;
