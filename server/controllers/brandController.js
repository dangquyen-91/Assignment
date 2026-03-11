const Brand = require('../models/Brand');
const Perfume = require('../models/Perfume');

// GET all brands - Admin only
exports.getAllBrands = async (req, res) => {
    try {
        const brands = await Brand.find();
        res.json({ success: true, data: brands });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET brand by ID - Admin only
exports.getBrandById = async (req, res) => {
    try {
        const brand = await Brand.findById(req.params.brandId);
        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }
        res.json({ success: true, data: brand });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST create brand - Admin only
exports.createBrand = async (req, res) => {
    try {
        const { brandName } = req.body;

        if (!brandName) {
            return res.status(400).json({ success: false, message: 'Brand name is required' });
        }

        // Check if brand name already exists
        const existingBrand = await Brand.findOne({ brandName: { $regex: new RegExp(`^${brandName}$`, 'i') } });
        if (existingBrand) {
            return res.status(400).json({ success: false, message: 'Brand name already exists' });
        }

        const brand = new Brand({ brandName });
        await brand.save();
        res.status(201).json({ success: true, message: 'Brand created successfully', data: brand });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// PUT update brand - Admin only
exports.updateBrand = async (req, res) => {
    try {
        const { brandName } = req.body;

        if (!brandName) {
            return res.status(400).json({ success: false, message: 'Brand name is required' });
        }

        const brand = await Brand.findByIdAndUpdate(
            req.params.brandId,
            { brandName },
            { new: true }
        );

        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }
        res.json({ success: true, message: 'Brand updated successfully', data: brand });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE brand - Admin only
exports.deleteBrand = async (req, res) => {
    try {
        // Check if brand has perfumes
        const perfumesWithBrand = await Perfume.countDocuments({ brand: req.params.brandId });
        if (perfumesWithBrand > 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete brand that has perfumes associated with it'
            });
        }

        const brand = await Brand.findByIdAndDelete(req.params.brandId);
        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }
        res.json({ success: true, message: 'Brand deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
