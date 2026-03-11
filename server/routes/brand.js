var express = require('express');
const brandController = require('../controllers/brandController');
const { isAdmin } = require('../middleware/auth');
var brandRouter = express.Router();

// All brand routes require Admin authentication
brandRouter.use(isAdmin);

// GET all brands, POST create brand
brandRouter.route('/')
    .get(brandController.getAllBrands)
    .post(brandController.createBrand);

// GET, PUT, DELETE brand by ID
brandRouter.route('/:brandId')
    .get(brandController.getBrandById)
    .put(brandController.updateBrand)
    .delete(brandController.deleteBrand);

module.exports = brandRouter;
