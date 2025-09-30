"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const auth_1 = require("./utils/auth");
const auth_2 = __importDefault(require("./routes/auth"));
const authMiddleware_1 = require("./middleware/authMiddleware");
const notes_1 = __importDefault(require("./routes/notes"));
const user_1 = __importDefault(require("./routes/user"));
const app = (0, express_1.default)();
// Middlewares
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
}));
app.use(express_1.default.json()); // Parse JSON body
app.use((0, morgan_1.default)('dev')); // Log HTTP requests
app.use('/api/auth', auth_2.default);
app.use('/api/notes', notes_1.default);
app.use('/api/users', user_1.default);
// Health check route
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', message: 'Server is healthy ✅' });
});
app.get('/auth-test', async (_req, res) => {
    const password = 'mySecret123';
    const hash = await (0, auth_1.hashPassword)(password);
    const match = await (0, auth_1.comparePassword)(password, hash);
    const token = (0, auth_1.generateToken)({ userId: '123' });
    const decoded = (0, auth_1.verifyToken)(token);
    res.json({
        original: password,
        hash,
        match,
        token,
        decoded,
    });
});
app.get('/api/protected', authMiddleware_1.requireAuth, (req, res) => {
    res.json({ message: 'You are authenticated ✅', user: req.user });
});
exports.default = app;
