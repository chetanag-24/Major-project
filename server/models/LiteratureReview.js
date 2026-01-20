const mongoose = require('mongoose');

const literatureReviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    topic: {
        type: String,
        required: [true, 'Please add a topic']
    },
    description: {
        type: String
    },
    status: {
        type: String,
        enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
        default: 'PENDING'
    },
    result: {
        type: String // or mongoose.Schema.Types.Mixed for JSON object
    },
    files: [{
        originalName: String,
        path: String,
        filename: String
    }],
    currentAgent: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('LiteratureReview', literatureReviewSchema);
