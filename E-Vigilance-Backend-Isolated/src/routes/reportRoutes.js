const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/reportController');
const AuthMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// Create report with file upload (requires authentication)
router.post('/', AuthMiddleware.authenticate, upload.single('evidence'), ReportController.create);

// Get all user reports (requires authentication)
router.get('/', AuthMiddleware.authenticate, ReportController.getUserReports);

// Get user statistics (requires authentication)
router.get('/stats', AuthMiddleware.authenticate, ReportController.getStats);

// Get single report (requires authentication)
router.get('/:id', AuthMiddleware.authenticate, ReportController.getOne);

module.exports = router;