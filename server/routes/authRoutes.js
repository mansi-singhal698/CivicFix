import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';
const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'civicfix_secret_jwt_key_2026';
// @route   POST /api/auth/register
// @desc    Register a new user (Citizen or Admin)
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, phone, address, role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = new User({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            phone: phone || '',
            address: address || '',
            role: role === 'admin' ? 'admin' : 'citizen',
            profileImage: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
        });
        await user.save();
        const token = jwt.sign({ id: user._id, role: user.role, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role,
                profileImage: user.profileImage,
                createdAt: user.createdAt,
            },
        });
    }
    catch (err) {
        res.status(500).json({ message: err.message || 'Server error during registration' });
    }
});
// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        if (user.isBlocked) {
            return res.status(403).json({ message: 'Your account has been blocked by municipal administration.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id, role: user.role, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role,
                profileImage: user.profileImage,
                createdAt: user.createdAt,
            },
        });
    }
    catch (err) {
        res.status(500).json({ message: err.message || 'Server error during login' });
    }
});
// @route   GET /api/auth/me
// @desc    Get current user profile
router.get('/me', authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user?.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching profile' });
    }
});
// @route   PUT /api/auth/profile
// @desc    Update profile info
router.put('/profile', authenticateToken, async (req, res) => {
    try {
        const { name, phone, address, profileImage } = req.body;
        const user = await User.findById(req.user?.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (name)
            user.name = name;
        if (phone !== undefined)
            user.phone = phone;
        if (address !== undefined)
            user.address = address;
        if (profileImage !== undefined)
            user.profileImage = profileImage;
        await user.save();
        res.json({
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            address: user.address,
            role: user.role,
            profileImage: user.profileImage,
            createdAt: user.createdAt,
        });
    }
    catch (err) {
        res.status(500).json({ message: 'Error updating profile' });
    }
});
export default router;
