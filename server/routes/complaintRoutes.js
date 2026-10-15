import { Router } from 'express';
import Complaint from '../models/Complaint.js';
import Notification from '../models/Notification.js';
import { authenticateToken, adminOnly } from '../middleware/auth.js';
const router = Router();
// Helper to send simulated status change email alert
const simulateEmailNotification = (userEmail, title, newStatus) => {
    console.log(`[EMAIL DISPATCH SIMULATOR] To: ${userEmail} | Subject: CivicFix Complaint Status Update: "${title}" | Status is now: ${newStatus}`);
};
// @route   GET /api/complaints
// @desc    Get complaints with search, filter, pagination
router.get('/', authenticateToken, async (req, res) => {
    try {
        const { search, category, status, priority, mineOnly, page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', } = req.query;
        const query = {};
        // Filter by user if mineOnly is true or citizen asking for their own
        if (mineOnly === 'true' && req.user) {
            query.reportedBy = req.user.id;
        }
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { 'location.address': { $regex: search, $options: 'i' } },
                { 'location.city': { $regex: search, $options: 'i' } },
                { 'location.pincode': { $regex: search, $options: 'i' } },
            ];
        }
        if (category && category !== 'All') {
            query.category = category;
        }
        if (status && status !== 'All') {
            query.status = status;
        }
        if (priority && priority !== 'All') {
            query.priority = priority;
        }
        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const skip = (pageNum - 1) * limitNum;
        const sortOptions = {};
        sortOptions[sortBy] = order === 'asc' ? 1 : -1;
        const complaints = await Complaint.find(query)
            .populate('reportedBy', 'name email phone profileImage')
            .sort(sortOptions)
            .skip(skip)
            .limit(limitNum);
        const total = await Complaint.countDocuments(query);
        res.json({
            complaints,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                pages: Math.ceil(total / limitNum),
            },
        });
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching complaints: ' + err.message });
    }
});
// @route   GET /api/complaints/:id
// @desc    Get complaint by ID
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id).populate('reportedBy', 'name email phone profileImage');
        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }
        res.json(complaint);
    }
    catch (err) {
        res.status(500).json({ message: 'Error retrieving complaint' });
    }
});
// @route   POST /api/complaints
// @desc    Report a new civic issue
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { title, description, category, images, location, priority } = req.body;
        if (!title || !description || !category || !location?.address || !location?.city || !location?.pincode) {
            return res.status(400).json({ message: 'Title, description, category, address, city, and pincode are required.' });
        }
        const newComplaint = new Complaint({
            title,
            description,
            category,
            images: images || [],
            location: {
                address: location.address,
                city: location.city,
                pincode: location.pincode,
                latitude: location.latitude || 37.7749,
                longitude: location.longitude || -122.4194,
            },
            priority: priority || 'Medium',
            status: 'Pending',
            statusHistory: [
                {
                    status: 'Pending',
                    updatedBy: req.user?.name || 'Citizen',
                    note: 'Issue reported to municipal portal',
                    timestamp: new Date(),
                },
            ],
            reportedBy: req.user?.id,
            assignedTo: 'Unassigned',
        });
        await newComplaint.save();
        const populated = await newComplaint.populate('reportedBy', 'name email phone profileImage');
        // Create Notification for user
        if (req.user?.id) {
            await Notification.create({
                userId: req.user.id,
                title: 'Complaint Submitted Successfully',
                message: `Your complaint "${title}" has been received and logged under ticket ID #${newComplaint._id.toString().slice(-6)}.`,
                complaintId: newComplaint._id,
            });
        }
        res.status(201).json(populated);
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to create complaint: ' + err.message });
    }
});
// @route   PUT /api/complaints/:id/status
// @desc    Update complaint status (Admin)
router.put('/:id/status', authenticateToken, adminOnly, async (req, res) => {
    try {
        const { status, note, resolutionNotes } = req.body;
        const validStatuses = [
            'Pending',
            'Under Review',
            'Assigned',
            'In Progress',
            'Resolved',
            'Closed',
        ];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status option' });
        }
        const complaint = await Complaint.findById(req.params.id).populate('reportedBy', 'email name');
        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }
        complaint.status = status;
        if (resolutionNotes) {
            complaint.resolutionNotes = resolutionNotes;
        }
        complaint.statusHistory.push({
            status,
            updatedBy: req.user?.name || 'Municipal Admin',
            note: note || `Status updated to ${status}`,
            timestamp: new Date(),
        });
        await complaint.save();
        // Create notification for citizen
        if (complaint.reportedBy) {
            const citizenUser = complaint.reportedBy;
            await Notification.create({
                userId: citizenUser._id,
                title: `Complaint Status Updated: ${status}`,
                message: `Your report "${complaint.title}" is now marked as ${status}.${note ? ' Note: ' + note : ''}`,
                complaintId: complaint._id,
            });
            // Send simulated email
            simulateEmailNotification(citizenUser.email, complaint.title, status);
        }
        res.json(complaint);
    }
    catch (err) {
        res.status(500).json({ message: 'Error updating status' });
    }
});
// @route   PUT /api/complaints/:id/assign
// @desc    Assign complaint to department or staff (Admin)
router.put('/:id/assign', authenticateToken, adminOnly, async (req, res) => {
    try {
        const { assignedTo, note } = req.body;
        if (!assignedTo) {
            return res.status(400).json({ message: 'Department/Official name is required' });
        }
        const complaint = await Complaint.findById(req.params.id).populate('reportedBy', 'email name');
        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }
        complaint.assignedTo = assignedTo;
        if (complaint.status === 'Pending' || complaint.status === 'Under Review') {
            complaint.status = 'Assigned';
        }
        complaint.statusHistory.push({
            status: complaint.status,
            updatedBy: req.user?.name || 'Municipal Admin',
            note: note || `Assigned to ${assignedTo}`,
            timestamp: new Date(),
        });
        await complaint.save();
        if (complaint.reportedBy) {
            const citizenUser = complaint.reportedBy;
            await Notification.create({
                userId: citizenUser._id,
                title: `Complaint Assigned`,
                message: `Your issue "${complaint.title}" has been assigned to ${assignedTo}.`,
                complaintId: complaint._id,
            });
        }
        res.json(complaint);
    }
    catch (err) {
        res.status(500).json({ message: 'Error assigning complaint' });
    }
});
// @route   DELETE /api/complaints/:id
// @desc    Delete complaint (Admin - e.g. for spam)
router.delete('/:id', authenticateToken, adminOnly, async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);
        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }
        await Complaint.findByIdAndDelete(req.params.id);
        res.json({ message: 'Complaint deleted successfully' });
    }
    catch (err) {
        res.status(500).json({ message: 'Error deleting complaint' });
    }
});
export default router;
