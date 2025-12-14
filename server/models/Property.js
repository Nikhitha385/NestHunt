const mongoose = require('mongoose');

const propertySchema = mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        location: {
            lat: Number,
            lng: Number,
        },
        price: {
            type: Number,
            required: true,
        },
        type: {
            type: String,
            enum: ['1BHK', '2BHK', '3BHK', 'Studio', 'PG'],
            required: true,
        },
        gender: {
            type: String,
            enum: ['Male', 'Female', 'Unisex'],
            required: true,
        },
        facilities: [String],
        images: [String],
        rating: {
            type: Number,
            required: true,
            default: 0,
        },
        numReviews: {
            type: Number,
            required: true,
            default: 0,
        },
        reviews: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Review',
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Property = mongoose.model('Property', propertySchema);

module.exports = Property;
