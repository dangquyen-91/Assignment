var express = require('express');
const perfumeController = require('../controllers/perfumeController');
const { isAuthenticated, isAdmin, setUser } = require('../middleware/auth');
var perfumeRouter = express.Router();

// Public routes - anyone can view
perfumeRouter.route('/')
    .get(perfumeController.getAllPerfumes)
    .post(isAdmin, perfumeController.createPerfume);

perfumeRouter.route('/:id')
    .get(setUser, perfumeController.getPerfumeDetail)
    .put(isAdmin, perfumeController.updatePerfume)
    .delete(isAdmin, perfumeController.deletePerfume);

// Comment routes - authenticated members only
perfumeRouter.route('/:id/comment')
    .post(isAuthenticated, perfumeController.addComment);

perfumeRouter.route('/:perfumeId/comment/:commentId')
    .put(isAuthenticated, perfumeController.updateComment)
    .delete(isAuthenticated, perfumeController.deleteComment);

module.exports = perfumeRouter;
