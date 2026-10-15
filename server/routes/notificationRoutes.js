import { Router } from 'express';
import Notification from '../models/Notification.js';
import { authenticateToken } from '../middleware/auth.js';
const router = Router();
// @route   GET /api/notifications
// @desc    Get current user notifications
router.get('/', authenticateToken, async (req, res) => {
    try {
        const notifications = await Notification.find({ userId: req.user?.id })
            .sort({ createdAt: -1 })
            .limit(30);
        const unreadCount = await Notification.countDocuments({
            userId: req.user?.id,
            isRead: false,
        });
        res.json({ notifications, unreadCount });
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching notifications' });
    }
});
// @route   PUT /api/notifications/:id/read
// @desc    Mark a notification as read
router.put('/:id/read', authenticateToken, async (req, res) => {
    try {
        const notification = await Notification.findOneAndUpdate({ _id: req.params.id, userId: req.user?.id }, { isRead: true }, { new: true });
        if (!notification) {
            return res.status(404).json({ message: 'Notification not found' });
        }
        res.json(notification);
    }
    catch (err) {
        res.status(500).json({ message: 'Error marking notification read' });
    }
});
// @route   PUT /api/notifications/read-all
// @desc    Mark all user notifications as read
router.put('/read-all', authenticateToken, async (req, res) => {
    try {
        await Notification.updateMany({ userId: req.user?.id, isRead: false }, { isRead: true });
        res.json({ message: 'All notifications marked as read' });
    }
    catch (err) {
        res.status(500).json({ message: 'Error marking all read' });
    }
});
export default router;
