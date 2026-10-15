import { Router } from 'express';
import Comment from '../models/Comment.js';
import Notification from '../models/Notification.js';
import Complaint from '../models/Complaint.js';
import { authenticateToken } from '../middleware/auth.js';
const router = Router();
// @route   GET /api/comments/complaint/:complaintId
// @desc    Get comments for a specific complaint
router.get('/complaint/:complaintId', authenticateToken, async (req, res) => {
    try {
        const comments = await Comment.find({ complaintId: req.params.complaintId })
            .populate('userId', 'name role profileImage email')
            .sort({ createdAt: 1 });
        res.json(comments);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching comments' });
    }
});
// @route   POST /api/comments/complaint/:complaintId
// @desc    Add a comment to a complaint
router.post('/complaint/:complaintId', authenticateToken, async (req, res) => {
    try {
        const { message } = req.body;
        if (!message || !message.trim()) {
            return res.status(400).json({ message: 'Comment text is required' });
        }
        const complaint = await Complaint.findById(req.params.complaintId);
        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }
        const comment = new Comment({
            complaintId: req.params.complaintId,
            userId: req.user?.id,
            message,
        });
        await comment.save();
        const populated = await comment.populate('userId', 'name role profileImage email');
        // Send notification to complaint reporter if someone else commented
        if (complaint.reportedBy && complaint.reportedBy.toString() !== req.user?.id) {
            await Notification.create({
                userId: complaint.reportedBy,
                title: 'New Update on Your Complaint',
                message: `${req.user?.name} (${req.user?.role}): "${message.slice(0, 50)}${message.length > 50 ? '...' : ''}"`,
                complaintId: complaint._id,
            });
        }
        res.status(201).json(populated);
    }
    catch (err) {
        res.status(500).json({ message: 'Error posting comment' });
    }
});
export default router;
