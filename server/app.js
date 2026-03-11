var express = require('express');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

var authRouter = require('./routes/auth');
var perfumeRouter = require('./routes/perfume');
var memberRouter = require('./routes/member');
var adminRouter = require('./routes/admin');
var brandRouter = require('./routes/brand');
var collectorsRouter = require('./routes/collectors');

var app = express();

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB successfully"))
    .catch(err => console.error("MongoDB connection error:", err));

// CORS configuration
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// API Routes
app.get('/', (_req, res) => res.json({ success: true, message: 'Perfume Collection API' }));
app.use('/auth', authRouter);
app.use('/perfumes', perfumeRouter);
app.use('/brands', brandRouter);
app.use('/member', memberRouter);
app.use('/admin', adminRouter);
app.use('/collectors', collectorsRouter);

// 404 handler
app.use(function(req, res) {
    res.status(404).json({ success: false, message: 'Route not found' });
});

// Error handler
app.use(function(err, req, res, next) {
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal server error'
    });
});

module.exports = app;
