import express from 'express';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { connectDB } from './server/config/db.js';
import { seedInitialData } from './server/utils/seedData.js';
import authRoutes from './server/routes/authRoutes.js';
import complaintRoutes from './server/routes/complaintRoutes.js';
import commentRoutes from './server/routes/commentRoutes.js';
import notificationRoutes from './server/routes/notificationRoutes.js';
import userRoutes from './server/routes/userRoutes.js';
import analyticsRoutes from './server/routes/analyticsRoutes.js';
dotenv.config();
async function startServer() {
    const app = express();
    const PORT = 3000;
    // Connect Database & Seed initial demo data
    await connectDB();
    await seedInitialData();
    // Middleware
    app.use(cors());
    app.use(express.json({ limit: '15mb' }));
    app.use(express.urlencoded({ extended: true, limit: '15mb' }));
    // API Routes
    app.use('/api/auth', authRoutes);
    app.use('/api/complaints', complaintRoutes);
    app.use('/api/comments', commentRoutes);
    app.use('/api/notifications', notificationRoutes);
    app.use('/api/users', userRoutes);
    app.use('/api/analytics', analyticsRoutes);
    // Health check endpoint
    app.get('/api/health', (req, res) => {
        res.json({ status: 'ok', app: 'CivicFix', timestamp: new Date() });
    });
    // Vite middleware for development / Static files for production
    if (process.env.NODE_ENV !== 'production') {
        const vite = await createViteServer({
            server: { middlewareMode: true },
            appType: 'spa',
        });
        app.use(vite.middlewares);
    }
    else {
        const distPath = path.join(process.cwd(), 'dist');
        app.use(express.static(distPath));
        app.get('*', (req, res) => {
            res.sendFile(path.join(distPath, 'index.html'));
        });
    }
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`CivicFix Server running on http://0.0.0.0:${PORT}`);
    });
}
startServer().catch((err) => {
    console.error('Failed to start server:', err);
});
