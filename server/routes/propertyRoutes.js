const express = require('express');
const {
    getProperties,
    getPropertyById,
    createProperty,
    createPropertyReview,
} = require('../controllers/propertyController');
const { protect, owner } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(getProperties).post(protect, owner, createProperty);
router.route('/:id').get(getPropertyById);
router.route('/:id/reviews').post(protect, createPropertyReview);

module.exports = router;
