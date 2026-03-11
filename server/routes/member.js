var express = require('express');
const memberController = require('../controllers/memberController');
const { isAuthenticated } = require('../middleware/auth');
var memberRouter = express.Router();

// All member routes require authentication
memberRouter.use(isAuthenticated);

memberRouter.route('/profile')
    .get(memberController.getProfile)
    .put(memberController.updateProfile);

memberRouter.route('/change-password')
    .post(memberController.changePassword);

module.exports = memberRouter;
