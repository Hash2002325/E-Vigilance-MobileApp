const ReportService = require('../services/reportService');
const ImageService = require('../services/imageService');

class ReportController {
  // Create new report with image upload
  static async create(req, res) {
    try {
      const userId = req.userId; // From auth middleware
      let evidenceUrl = null;

      // If file was uploaded, upload to Cloudinary
      if (req.file) {
        console.log('📤 Uploading file to Cloudinary:', req.file.filename);
        const uploadResult = await ImageService.uploadImage(req.file.path);
        evidenceUrl = uploadResult.url;
        console.log('✅ Cloudinary URL:', evidenceUrl);
      }

      // Prepare report data with Cloudinary URL
      const reportData = {
        ...req.body,
        evidencePath: evidenceUrl // Cloudinary URL instead of local path
      };

      const result = await ReportService.createReport(userId, reportData);
      res.status(201).json(result);
    } catch (error) {
      console.error('❌ Report creation error:', error);
      res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Failed to create report'
      });
    }
  }

  // Get all user reports
  static async getUserReports(req, res) {
    try {
      const userId = req.userId;
      const result = await ReportService.getUserReports(userId);
      res.json(result);
    } catch (error) {
      console.error('Get reports error:', error);
      res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Failed to get reports'
      });
    }
  }

  // Get single report
  static async getOne(req, res) {
    try {
      const userId = req.userId;
      const reportId = req.params.id;
      const result = await ReportService.getReportById(userId, reportId);
      res.json(result);
    } catch (error) {
      console.error('Get report error:', error);
      res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Failed to get report'
      });
    }
  }

  // Get user statistics
  static async getStats(req, res) {
    try {
      const userId = req.userId;
      const result = await ReportService.getUserStats(userId);
      res.json(result);
    } catch (error) {
      console.error('Get stats error:', error);
      res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Failed to get statistics'
      });
    }
  }
}

module.exports = ReportController;