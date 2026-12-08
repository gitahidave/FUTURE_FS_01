import express from 'express';
import Project from '../models/Project.js';

const router = express.Router();

// Simple admin guard for write operations
const verifyAdmin = (req, res, next) => {
    const secret = req.headers['x-admin-secret'];
    if (!secret || secret !== process.env.ADMIN_SECRET) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    next();
};

// GET all projects (Public)
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
    }
});

// POST create a new project (Protected)
router.post('/', verifyAdmin, async (req, res) => {
    try {
        const project = await Project.create(req.body);
        res.status(201).json(project);
    } catch (error) {
        res.status(400).json({ message: 'Invalid project data', error: error.message });
    }
});

// PUT update an existing project (Protected)
router.put('/:id', verifyAdmin, async (req, res) => {
    try {
        const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updated) return res.status(404).json({ message: 'Project not found' });
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: 'Failed to update project', error: error.message });
    }
});

// DELETE remove a project (Protected)
router.delete('/:id', verifyAdmin, async (req, res) => {
    try {
        const deleted = await Project.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Project not found' });
        res.json({ message: 'Project deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete project', error: error.message });
    }
});

export default router;