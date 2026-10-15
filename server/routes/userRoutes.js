import { Router } from 'express';
import User from '../models/User.js';
import Complaint from '../models/Complaint.js';
import { authenticateToken, adminOnly } from '../middleware/auth.js';
const router = Router();
// @route   GET /api/users
// @desc    Get all users with search and role filter (Admin)
router.get('/', authenticateToken, adminOnly, async (req, res) => {
    try {
        const { search, role } = req.query;
        const query = {};
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } },
            ];
        }
        if (role && role !== 'All') {
            query.role = role;
        }
        const users = await User.find(query).select('-password').sort({ createdAt: -1 });
        // Attach count of reported complaints for each user
        const usersWithStats = await Promise.all(users.map(async (u) => {
            const complaintCount = await Complaint.countDocuments({ reportedBy: u._id });
            return {
                ...u.toObject(),
                complaintCount,
            };
        }));
        res.json(usersWithStats);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching users' });
    }
});
// @route   PUT /api/users/:id/block
// @desc    Block / Unblock a user (Admin)
router.put('/:id/block', authenticateToken, adminOnly, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Admin accounts cannot be blocked' });
        }
        user.isBlocked = !user.isBlocked;
        await user.save();
        res.json({
            message: `User ${user.isBlocked ? 'blocked' : 'unblocked'} successfully`,
            isBlocked: user.isBlocked,
        });
    }
    catch (err) {
        res.status(500).json({ message: 'Error updating user block status' });
    }
});
// @route   DELETE /api/users/:id
// @desc    Delete a user (Admin)
router.delete('/:id', authenticateToken, adminOnly, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Cannot delete admin user' });
        }
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    }
    catch (err) {
        res.status(500).json({ message: 'Error deleting user' });
    }
});
export default router;
