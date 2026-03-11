const jwt = require('jsonwebtoken');
const Member = require('../models/Member');

const JWT_SECRET = process.env.JWT_SECRET || 'perfume-shop-jwt-secret';

// Check if user is logged in (JWT)
const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ success: false, message: 'No token provided' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const member = await Member.findById(decoded.memberId);
        if (!member) {
            return res.status(401).json({ success: false, message: 'Member not found' });
        }

        req.user = member;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// Check if user is an admin (JWT)
const isAdmin = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ success: false, message: 'No token provided' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const member = await Member.findById(decoded.memberId);
        if (!member) {
            return res.status(401).json({ success: false, message: 'Member not found' });
        }

        if (!member.isAdmin) {
            return res.status(403).json({ success: false, message: 'Access denied. Admin only.' });
        }

        req.user = member;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// Check if the user is the owner of the resource
const isOwner = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ success: false, message: 'No token provided' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const userId = decoded.memberId;
        const resourceId = req.params.id;

        if (userId === resourceId) {
            req.user = await Member.findById(userId);
            return next();
        }

        return res.status(403).json({ success: false, message: 'You can only access your own resources' });
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// Make user available in request (for optional authentication)
const setUser = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (token) {
            const decoded = jwt.verify(token, JWT_SECRET);
            const member = await Member.findById(decoded.memberId);
            if (member) {
                req.user = member;
            }
        }
    } catch (error) {
        // Token invalid or expired, continue without user
    }
    next();
};

module.exports = { isAuthenticated, isAdmin, isOwner, setUser };
