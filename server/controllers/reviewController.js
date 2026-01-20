const LiteratureReview = require('../models/LiteratureReview');
const orchestrator = require('../agents/orchestrator');

// @desc    Get user reviews
// @route   GET /api/reviews
// @access  Private
const getReviews = async (req, res) => {
    try {
        const reviews = await LiteratureReview.find({ user: req.user.id });
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
    console.log('Headers:', req.headers['content-type']);
    console.log('Body:', req.body);
    console.log('Files:', req.files);
    const { topic, description } = req.body;

    if (!topic) {
        return res.status(400).json({ message: 'Please add a topic' });
    }

    try {
        const review = await LiteratureReview.create({
            user: req.user.id,
            topic,
            description,
            status: 'PENDING',
            files: req.files ? req.files.map(file => ({
                originalName: file.originalname,
                path: file.path,
                filename: file.filename
            })) : []
        });

        // Start the agent workflow asynchronously
        runAgentWorkflow(review._id, topic, description);

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Helper function to run the agent workflow
const runAgentWorkflow = async (reviewId, topic, description) => {
    try {
        await LiteratureReview.findByIdAndUpdate(reviewId, { status: 'PROCESSING' });

        const initialData = { topic, description };

        // Define a status update callback to update the DB as agents progress (optional, but good for UX)
        const updateStatusCallback = async (agentName, status) => {
            console.log(`Review ${reviewId}: Agent ${agentName} is ${status}`);
            if (status === 'processing') {
                await LiteratureReview.findByIdAndUpdate(reviewId, { currentAgent: agentName });
            }
        };

        const result = await orchestrator.runWorkflow(initialData, updateStatusCallback);

        await LiteratureReview.findByIdAndUpdate(reviewId, {
            status: 'COMPLETED',
            result: JSON.stringify(result) // Store as JSON string or adjust schema to Mixed
        });

    } catch (error) {
        console.error(`Workflow failed for review ${reviewId}:`, error);
        await LiteratureReview.findByIdAndUpdate(reviewId, {
            status: 'FAILED',
            // potentially store error message
        });
    }
};

// @desc    Get review status
// @route   GET /api/reviews/:id/status
// @access  Private
const getReviewStatus = async (req, res) => {
    try {
        const review = await LiteratureReview.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        // Ensure user owns the review
        if (review.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.status(200).json({
            status: review.status,
            currentAgent: review.currentAgent,
            result: review.result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getReviews,
    createReview,
    getReviewStatus
};
