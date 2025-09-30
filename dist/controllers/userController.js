"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = getMe;
const db_1 = __importDefault(require("../db"));
async function getMe(req, res) {
    try {
        const userId = req.user?.userId; // from auth middleware
        const user = await db_1.default.user.findUnique({
            where: { id: userId },
            select: { id: true, email: true, createdAt: true },
        });
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json(user);
    }
    catch (err) {
        res.status(500).json({ error: "Failed to fetch user profile" });
    }
}
