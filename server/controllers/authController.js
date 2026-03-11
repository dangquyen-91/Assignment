const Member = require('../models/Member');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'perfume-shop-jwt-secret';

// POST login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const member = await Member.findOne({ email });

        if (!member) {
            return res.status(400).json({ success: false, message: 'Email not found!' });
        }

        const isMatch = await bcrypt.compare(password, member.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid credentials' });
        }

        const accessToken = jwt.sign({
            memberId: member._id,
            email: member.email,
            isAdmin: member.isAdmin
        }, JWT_SECRET, { expiresIn: '1h' });

        res.json({
            success: true,
            accessToken,
            user: {
                _id: member._id,
                email: member.email,
                name: member.name,
                isAdmin: member.isAdmin
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST register
exports.register = async (req, res) => {
    try {
        const { email, password, name, YOB, gender } = req.body;

        // Validate required fields
        if (!email || !password || !name || !YOB) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ success: false, message: 'Invalid email format' });
        }

        // Validate password length
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
        }

        // Validate name length
        if (name.trim().length < 2) {
            return res.status(400).json({ success: false, message: 'Name must be at least 2 characters' });
        }

        // Validate YOB (must be at least 13 years old)
        const currentYear = new Date().getFullYear();
        const yob = parseInt(YOB);
        if (isNaN(yob) || yob < 1900 || yob > currentYear - 13) {
            return res.status(400).json({ success: false, message: 'You must be at least 13 years old to register' });
        }

        const existingMember = await Member.findOne({ email: email.toLowerCase().trim() });
        if (existingMember) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const member = await Member.create({
            email: email.toLowerCase().trim(),
            password: hashPassword,
            name: name.trim(),
            YOB: yob,
            gender: gender === 'true' || gender === true,
            isAdmin: false
        });

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            member: {
                _id: member._id,
                email: member.email,
                name: member.name
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST logout (JWT - just inform client to remove token)
exports.logout = (req, res) => {
    res.json({ success: true, message: 'Logged out successfully. Please remove token from client.' });
};
