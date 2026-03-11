const Perfume = require('../models/Perfume');
const Brand = require('../models/Brand');

exports.getAllPerfumes = async (req, res) => {
    try {
        const { search, brand } = req.query;
        let query = {};

        if (search) {
            query.perfumeName = { $regex: search, $options: 'i' };
        }

        if (brand) {
            query.brand = brand;
        }

        const perfumes = await Perfume.find(query).populate('brand');
        const brands = await Brand.find();

        res.json({ success: true, data: { perfumes, brands } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getPerfumeDetail = async (req, res) => {
    try {
        const perfume = await Perfume.findById(req.params.id)
            .populate('brand')
            .populate('comments.author', 'name email');

        if (!perfume) {
            return res.status(404).json({ success: false, message: 'Perfume not found' });
        }

        let hasCommented = false;
        if (req.user) {
            hasCommented = perfume.comments.some(
                c => c.author && c.author._id.toString() === req.user._id.toString()
            );
        }

        res.json({ success: true, data: { perfume, hasCommented } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.addComment = async (req, res) => {
    try {
        // Admin cannot add comments
        if (req.user.isAdmin) {
            return res.status(403).json({ success: false, message: 'Administrators cannot write product reviews' });
        }

        const perfume = await Perfume.findById(req.params.id);

        if (!perfume) {
            return res.status(404).json({ success: false, message: 'Perfume not found' });
        }

        const existingComment = perfume.comments.find(
            c => c.author.toString() === req.user._id.toString()
        );

        if (existingComment) {
            return res.status(400).json({ success: false, message: 'You have already commented on this perfume' });
        }

        const { rating, content } = req.body;
        perfume.comments.push({
            rating: parseInt(rating),
            content,
            author: req.user._id
        });

        await perfume.save();
        res.status(201).json({ success: true, message: 'Comment added successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateComment = async (req, res) => {
    try {
        const perfume = await Perfume.findById(req.params.perfumeId);
        if (!perfume) {
            return res.status(404).json({ success: false, message: 'Perfume not found' });
        }

        const comment = perfume.comments.id(req.params.commentId);
        if (!comment) {
            return res.status(404).json({ success: false, message: 'Comment not found' });
        }

        if (comment.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'You can only edit your own comments' });
        }

        comment.rating = parseInt(req.body.rating);
        comment.content = req.body.content;
        await perfume.save();

        res.json({ success: true, message: 'Comment updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteComment = async (req, res) => {
    try {
        const perfume = await Perfume.findById(req.params.perfumeId);
        if (!perfume) {
            return res.status(404).json({ success: false, message: 'Perfume not found' });
        }

        const comment = perfume.comments.id(req.params.commentId);
        if (!comment) {
            return res.status(404).json({ success: false, message: 'Comment not found' });
        }

        if (comment.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'You can only delete your own comments' });
        }

        perfume.comments.pull(req.params.commentId);
        await perfume.save();

        res.json({ success: true, message: 'Comment deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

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
