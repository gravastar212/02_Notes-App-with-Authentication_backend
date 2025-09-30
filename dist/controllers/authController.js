"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const db_1 = __importDefault(require("../db"));
const auth_1 = require("../utils/auth");
const registerUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if user already exists
        const existingUser = await db_1.default.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        // Hash password
        const hashed = await (0, auth_1.hashPassword)(password);
        // Create user
        const user = await db_1.default.user.create({
            data: { email, password: hashed },
        });
        // Generate token
        const token = (0, auth_1.generateToken)({ userId: user.id, email: user.email });
        return res.status(201).json({
            user: {
                id: user.id,
                email: user.email,
                createdAt: user.createdAt,
            },
            token,
        });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal server error' });
    }
};
exports.registerUser = registerUser;
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Find user
        const user = await db_1.default.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        // Compare passwords
        const isMatch = await (0, auth_1.comparePassword)(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        // Generate token
        const token = (0, auth_1.generateToken)({ userId: user.id, email: user.email });
        return res.status(200).json({
            user: {
                id: user.id,
                email: user.email,
                createdAt: user.createdAt,
            },
            token,
        });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal server error' });
    }
};
exports.loginUser = loginUser;
