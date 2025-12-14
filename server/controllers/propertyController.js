const Property = require('../models/Property');

// @desc    Fetch all properties
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res) => {
    try {
        const keyword = req.query.keyword
            ? {
                $or: [
                    { title: { $regex: req.query.keyword, $options: 'i' } },
                    { city: { $regex: req.query.keyword, $options: 'i' } },
                    { address: { $regex: req.query.keyword, $options: 'i' } },
                ],
            }
            : {};

        const properties = await Property.find({ ...keyword });
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single property
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id).populate('reviews');

        if (property) {
            res.json(property);
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a property
// @route   POST /api/properties
// @access  Private/Owner
const createProperty = async (req, res) => {
    const {
        title,
        description,
        address,
        city,
        price,
        type,
        gender,
        facilities,
        images,
    } = req.body;

    try {
        const property = new Property({
            owner: req.user._id,
            title,
            description,
            address,
            city,
            price,
            type,
            gender,
            facilities,
            images,
        });

        const createdProperty = await property.save();
        res.status(201).json(createdProperty);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new review
// @route   POST /api/properties/:id/reviews
// @access  Private
const createPropertyReview = async (req, res) => {
    const { rating, comment } = req.body;

    try {
        const property = await Property.findById(req.params.id);

        if (property) {
            const alreadyReviewed = property.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );

            if (alreadyReviewed) {
                return res.status(400).json({ message: 'Property already reviewed' });
            }

            const review = {
                name: req.user.name,
                rating: Number(rating),
                comment,
                user: req.user._id,
            };

            property.reviews.push(review);

            property.numReviews = property.reviews.length;

            property.rating =
                property.reviews.reduce((acc, item) => item.rating + acc, 0) /
                property.reviews.length;

            await property.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProperties,
    getPropertyById,
    createProperty,
    createPropertyReview,
};
