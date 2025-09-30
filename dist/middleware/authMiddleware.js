"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const auth_1 = require("../utils/auth");
function requireAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }
        const token = authHeader.split(' ')[1];
        const decoded = (0, auth_1.verifyToken)(token);
        req.user = decoded; // attach decoded payload to request
        next();
    }
    catch (err) {
        console.error('Auth error:', err);
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}
