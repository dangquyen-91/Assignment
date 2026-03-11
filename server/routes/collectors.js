var express = require('express');
const Member = require('../models/Member');
const { isAdmin } = require('../middleware/auth');
var collectorsRouter = express.Router();

// Task 4: GET all members - Admin only
// Ordinary members are forbidden from performing this operation
collectorsRouter.route('/')
    .get(isAdmin, async (req, res) => {
        try {
            const members = await Member.find().select('-password');
            res.json({ success: true, data: members });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    });

module.exports = collectorsRouter;
