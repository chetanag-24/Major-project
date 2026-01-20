const express = require('express');
const router = express.Router();
const { getReviews, createReview, getReviewStatus } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

const multer = require('multer');
const path = require('path');

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const upload = multer({ storage });

router.get('/', protect, getReviews);
router.post('/', protect, upload.array('files'), createReview);
router.get('/:id/status', protect, getReviewStatus);

module.exports = router;
