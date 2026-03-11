const Member = require('../models/Member');
const Brand = require('../models/Brand');
const Perfume = require('../models/Perfume');

// Dashboard
exports.getDashboard = async (req, res) => {
    try {
        const memberCount = await Member.countDocuments();
        const perfumeCount = await Perfume.countDocuments();
        const brandCount = await Brand.countDocuments();

        res.json({ success: true, data: { memberCount, perfumeCount, brandCount } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Members - GET all members
exports.getAllMembers = async (req, res) => {
    try {
        const members = await Member.find().select('-password');
        res.json({ success: true, data: members });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Brands - GET all
exports.getAllBrands = async (req, res) => {
    try {
        const brands = await Brand.find();
        res.json({ success: true, data: brands });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Brands - GET by ID
exports.getBrandById = async (req, res) => {
    try {
        const brand = await Brand.findById(req.params.id);
        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }
        res.json({ success: true, data: brand });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Brands - POST create
exports.createBrand = async (req, res) => {
    try {
        const { brandName } = req.body;

        if (!brandName) {
            return res.status(400).json({ success: false, message: 'Brand name is required' });
        }

        const brand = new Brand({ brandName });
        await brand.save();

        res.status(201).json({ success: true, message: 'Brand created successfully', data: brand });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Brands - PUT update
exports.updateBrand = async (req, res) => {
    try {
        const { brandName } = req.body;

        if (!brandName) {
            return res.status(400).json({ success: false, message: 'Brand name is required' });
        }

        const brand = await Brand.findByIdAndUpdate(req.params.id, { brandName }, { new: true });
        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }

        res.json({ success: true, message: 'Brand updated successfully', data: brand });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Brands - DELETE
exports.deleteBrand = async (req, res) => {
    try {
        const perfumesWithBrand = await Perfume.countDocuments({ brand: req.params.id });
        if (perfumesWithBrand > 0) {
            return res.status(400).json({ success: false, message: 'Cannot delete brand that has perfumes' });
        }

        const brand = await Brand.findByIdAndDelete(req.params.id);
        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }

        res.json({ success: true, message: 'Brand deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Perfumes - GET all
exports.getAllPerfumes = async (req, res) => {
    try {
        const perfumes = await Perfume.find().populate('brand');
        res.json({ success: true, data: perfumes });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Perfumes - GET by ID
exports.getPerfumeById = async (req, res) => {
    try {
        const perfume = await Perfume.findById(req.params.id).populate('brand');
        if (!perfume) {
            return res.status(404).json({ success: false, message: 'Perfume not found' });
        }
        res.json({ success: true, data: perfume });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Perfumes - POST create
exports.createPerfume = async (req, res) => {
    try {
        const { perfumeName, uri, price, concentration, description, ingredients, volume, targetAudience, brand } = req.body;

        const perfume = new Perfume({
            perfumeName,
            uri,
            price: parseFloat(price),
            concentration,
            description,
            ingredients,
            volume: parseFloat(volume),
            targetAudience,
            brand
        });

        await perfume.save();
        res.status(201).json({ success: true, message: 'Perfume created successfully', data: perfume });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Perfumes - PUT update
exports.updatePerfume = async (req, res) => {
    try {
        const { perfumeName, uri, price, concentration, description, ingredients, volume, targetAudience, brand } = req.body;

        const perfume = await Perfume.findByIdAndUpdate(req.params.id, {
            perfumeName,
            uri,
            price: parseFloat(price),
            concentration,
            description,
            ingredients,
            volume: parseFloat(volume),
            targetAudience,
            brand
        }, { new: true });

        if (!perfume) {
            return res.status(404).json({ success: false, message: 'Perfume not found' });
        }

        res.json({ success: true, message: 'Perfume updated successfully', data: perfume });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Perfumes - DELETE
exports.deletePerfume = async (req, res) => {
    try {
        const perfume = await Perfume.findByIdAndDelete(req.params.id);
        if (!perfume) {
            return res.status(404).json({ success: false, message: 'Perfume not found' });
        }

        res.json({ success: true, message: 'Perfume deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
