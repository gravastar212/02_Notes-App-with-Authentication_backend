"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.comparePassword = comparePassword;
exports.generateToken = generateToken;
exports.verifyToken = verifyToken;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const SALT_ROUNDS = 10;
async function hashPassword(password) {
    return await bcryptjs_1.default.hash(password, SALT_ROUNDS);
}
async function comparePassword(password, hashed) {
    return await bcryptjs_1.default.compare(password, hashed);
}
function generateToken(payload) {
    const secret = process.env.JWT_SECRET || 'fallback-secret-for-testing';
    return jsonwebtoken_1.default.sign(payload, secret, {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });
}
function verifyToken(token) {
    const secret = process.env.JWT_SECRET || 'fallback-secret-for-testing';
    return jsonwebtoken_1.default.verify(token, secret);
}
