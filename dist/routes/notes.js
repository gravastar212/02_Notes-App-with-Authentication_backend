"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = __importDefault(require("../db"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
// Create note
router.post('/', authMiddleware_1.requireAuth, async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title)
            return res.status(400).json({ error: 'Title is required' });
        const note = await db_1.default.note.create({
            data: {
                title,
                content,
                userId: req.user.userId,
            },
        });
        res.status(201).json(note);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get all notes for user
router.get('/', authMiddleware_1.requireAuth, async (req, res) => {
    try {
        const notes = await db_1.default.note.findMany({
            where: { userId: req.user.userId },
            orderBy: { createdAt: 'desc' },
        });
        res.json(notes);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get one note
router.get('/:id', authMiddleware_1.requireAuth, async (req, res) => {
    try {
        const note = await db_1.default.note.findUnique({
            where: { id: req.params.id },
        });
        if (!note || note.userId !== req.user.userId) {
            return res.status(404).json({ error: 'Note not found' });
        }
        res.json(note);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Update note
router.put('/:id', authMiddleware_1.requireAuth, async (req, res) => {
    try {
        const { title, content } = req.body;
        const note = await db_1.default.note.findUnique({ where: { id: req.params.id } });
        if (!note || note.userId !== req.user.userId) {
            return res.status(404).json({ error: 'Note not found' });
        }
        const updated = await db_1.default.note.update({
            where: { id: req.params.id },
            data: { title, content },
        });
        res.json(updated);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Delete note
router.delete('/:id', authMiddleware_1.requireAuth, async (req, res) => {
    try {
        const note = await db_1.default.note.findUnique({ where: { id: req.params.id } });
        if (!note || note.userId !== req.user.userId) {
            return res.status(404).json({ error: 'Note not found' });
        }
        await db_1.default.note.delete({ where: { id: req.params.id } });
        res.json({ message: 'Note deleted' });
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.default = router;
