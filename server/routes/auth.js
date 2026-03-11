var express = require('express');
const authController = require('../controllers/authController');
var authRouter = express.Router();

authRouter.route('/login')
    .post(authController.login);

authRouter.route('/register')
    .post(authController.register);

authRouter.route('/logout')
    .post(authController.logout);

module.exports = authRouter;
