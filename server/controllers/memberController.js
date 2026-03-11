const Member = require('../models/Member');
const Perfume = require('../models/Perfume');
const bcrypt = require('bcrypt');

// GET profile page
exports.getProfile = async (req, res) => {
    try {
        const member = await Member.findById(req.user._id).select('-password');
        if (!member) {
            return res.status(404).json({ success: false, message: 'Member not found' });
        }

        const perfumesWithComments = await Perfume.find({
            'comments.author': req.user._id
        }).populate('brand');

        const myComments = [];
        perfumesWithComments.forEach(perfume => {
            perfume.comments.forEach(comment => {
                if (comment.author.toString() === req.user._id.toString()) {
                    myComments.push({
                        perfume: {
                            _id: perfume._id,
                            perfumeName: perfume.perfumeName,
                            brand: perfume.brand
                        },
                        comment
                    });
                }
            });
        });

        res.json({ success: true, data: { member, myComments } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// PUT update profile
exports.updateProfile = async (req, res) => {
    try {
        const { name, YOB, gender } = req.body;

        // Validate name
        if (!name || name.trim().length < 2) {
            return res.status(400).json({ success: false, message: 'Name must be at least 2 characters' });
        }

        // Validate YOB
        const currentYear = new Date().getFullYear();
        const yob = parseInt(YOB);
        if (isNaN(yob) || yob < 1900 || yob > currentYear - 13) {
            return res.status(400).json({ success: false, message: 'Invalid year of birth' });
        }

        const member = await Member.findById(req.user._id);
        if (!member) {
            return res.status(404).json({ success: false, message: 'Member not found' });
        }

        member.name = name.trim();
        member.YOB = yob;
        member.gender = gender === 'true' || gender === true;
        await member.save();

        res.json({
            success: true,
            message: 'Profile updated successfully',
            member: { name: member.name, YOB: member.YOB, gender: member.gender }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST change password
exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Validate required fields
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ success: false, message: 'Current and new password are required' });
        }

        // Validate new password length
        if (newPassword.length < 6) {
            return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
        }

        // Prevent same password
        if (currentPassword === newPassword) {
            return res.status(400).json({ success: false, message: 'New password must be different from current password' });
        }

        const member = await Member.findById(req.user._id);
        if (!member) {
            return res.status(404).json({ success: false, message: 'Member not found' });
        }

        const isMatch = await bcrypt.compare(currentPassword, member.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Current password is incorrect' });
        }

        member.password = await bcrypt.hash(newPassword, 10);
        await member.save();

        res.json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
