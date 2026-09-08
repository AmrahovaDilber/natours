const mongoose = require('mongoose');
const slugify = require('slugify');
const validator = require('validator')
const User = require('./userModel');

// Tour document structure and validation rules.
const tourSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'A tour must have a name'],
        unique: true,
        trim: true,
        maxLength: [40, 'A tour must have less or equal than 40 characters'],
        minLength: [10, 'A tour name must have less or eqaul than 10 characters'],
        validate: [validator.isAlpha, 'Tour name must only contain characters']
    },
    slug: String,
    duration: {
        type: Number,
        required: [true, 'A tour must have a duration'],
    },

    ratingsAverage: {
        type: Number,
        default: 4.5,
        min: [1, 'Rating must be above 1.0'],
        max: [5, 'Rating must be below 5.0']
    },
    ratingsQuantity: {
        type: Number,
        default: 0,
    },
    difficulty: {
        type: String,
        required: [true, 'A tour must have a difficulty'],
        enum: {
            values: ['easy', 'medium', 'difficult'],
            message: 'Difficulty is either: easy,medium,difficult'
        }
    },
    maxGroupSize: {
        type: Number,
        required: [true, 'A tour must have a group size'],
    },
    price: {
        type: Number,
        required: [true, 'A tour must have a price'],
    },
    discount: {
        type: Number,
        validate: {
            validator: function (val) {
                return val < this.price;
            }
        }
    },
    summary: {
        type: String,
        trim: true,
        required: [true, 'A tour must have a summary'],
    },
    description: {
        type: String,
        trim: true,
    },
    imageCover: {
        type: String,
        required: [true, 'A tour must have a cover image'],
    },
    images: [String],
    createdAt: {
        type: Date,
        default: Date.now(),
    },
    startDates: [Date],
    secretTour: {
        type: Boolean,
        default: false
    },
    startLocation: {
        type: {
            type: String,
            default: 'Point',
            enum: ['Point']
        },
        coordinates: [Number],
        address: String,
        description: String,
    },
    locations: [
        {
            type: {
                type: String,
                default: 'Point',
                enum: ['Point']
            },
            coordinates: [Number],
            address: String,
            description: String,
            day: Number,
        }
    ],
    guides: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'User'
        }
    ]
},
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    });

// Virtual fields are calculated when the document is returned, but are not stored in MongoDB.
tourSchema.virtual('durationWeeks').get(function () {
    return this.duration / 7;
});

// Create a URL-friendly slug whenever a tour is saved.
tourSchema.pre('save', function (next) {
    console.log('Will save document...');
    next();
});

tourSchema.pre('save', function (next) {
    this.slug = slugify(this.name, { lower: true });
    next();
});

tourSchema.pre('save', async function (next) {
    this.guides = this.guides.map(async id => await User.findById(id));
    this.guides = await Promise.all(this.guides);
    console.log('About to save the document...');
    next();
});

// Hide secret tours from normal find queries.
tourSchema.pre('find', function (next) {
    this.find({ secretTour: { $ne: true } });
    console.log('Query is about to be executed...');
    next();
});

// Track query execution time for debugging.
tourSchema.pre(/^find/, function (next) {
    this.start = Date.now();
    next();
});

tourSchema.post(/^find/, function (docs, next) {
    console.log(`Query took ${Date.now() - this.start} milliseconds`);
    next();
});

tourSchema.pre(/^find/, function (next) {
    this.populate({ path: 'guides', select: '-__v -passwordChangedAt' });
    next();
});

// Log aggregation pipelines while developing query behavior.
tourSchema.pre('aggregate', function (next) {
    this.pipeline().unshift({ $match: { secretTour: { $ne: true } } });
    next();
});

const Tour = mongoose.model('Tour', tourSchema);

module.exports = Tour;