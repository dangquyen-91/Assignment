var express = require('express');
const adminController = require('../controllers/adminController');
const { isAdmin } = require('../middleware/auth');
var adminRouter = express.Router();

// All admin routes require Admin authentication
adminRouter.use(isAdmin);

// Dashboard
adminRouter.route('/')
    .get(adminController.getDashboard);

// Members - Admin can view all members but cannot edit/delete
adminRouter.route('/members')
    .get(adminController.getAllMembers);

// Brands - CRUD
adminRouter.route('/brands')
    .get(adminController.getAllBrands)
    .post(adminController.createBrand);

adminRouter.route('/brands/:id')
    .get(adminController.getBrandById)
    .put(adminController.updateBrand)
    .delete(adminController.deleteBrand);

// Perfumes - CRUD
adminRouter.route('/perfumes')
    .get(adminController.getAllPerfumes)
    .post(adminController.createPerfume);

adminRouter.route('/perfumes/:id')
    .get(adminController.getPerfumeById)
    .put(adminController.updatePerfume)
    .delete(adminController.deletePerfume);

module.exports = adminRouter;
