const mongoose = require('mongoose');
const slugify = require('slugify');

const tourSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'A tour must have a name'],
        unique: true,
    },
    slug: String,
    duration: {
        type: Number,
        required: [true, 'A tour must have a duration'],
    },

    ratingsAverage: {
        type: Number,
        default: 4.5,
    },
    ratingsQuantity: {
        type: Number,
        default: 0,
    },
    difficulty: {
        type: String,
        required: [true, 'A tour must have a difficulty'],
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
            },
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
    }
}
    ,
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    });

// Virtual property is used to create a property that is not stored in the database but can be derived from existing data. In this case, we are creating a virtual property called 'durationWeeks' that calculates the duration of the tour in weeks by dividing the duration (in days) by 7. This allows us to easily access the duration in weeks without having to store it in the database.
tourSchema.virtual('durationWeeks').get(function () {
    return this.duration / 7;
});
tourSchema.pre('save', function (next) {
    console.log('Will save document...');
    next();
});

tourSchema.pre('save', function (next) {
    this.slug = slugify(this.name, { lower: true });
    next();
});

//QUERY MIDDLEWARE
tourSchema.pre('find', function (next) {
    this.find({ secretTour: { $ne: true } });  
    console.log('Query is about to be executed...');
    next();
});

tourSchema.pre(/^find/, function (next) {
    this.start = Date.now();
    next();
});

tourSchema.post(/^find/, function (docs, next) {
    console.log(`Query took ${Date.now() - this.start} milliseconds`);
    next();
});


const Tour = mongoose.model('Tour', tourSchema);

module.exports = Tour;