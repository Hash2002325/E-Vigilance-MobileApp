const ReportModel = require('../models/reportModel');

class ReportService {
  // Create new report
  static async createReport(userId, reportData) {
    console.log('📍 RECEIVED REPORT DATA:', JSON.stringify(reportData, null, 2));
    const {
      evidencePath,
      vehicleType,
      vehicleNumber,
      vehicleModel,
      dateTime,
      issueType,
      location,
      latitude,        
      longitude, 
      additionalDetails
    } = reportData;

    // Validation
    if (!vehicleType || !vehicleNumber || !dateTime || !issueType) {
      throw { status: 400, message: 'Required fields: vehicleType, vehicleNumber, dateTime, issueType' };
    }

    const report = await ReportModel.createReport({
      userId,
      evidencePath,
      vehicleType,
      vehicleNumber,
      vehicleModel,
      dateTime,
      issueType,
      location,
      latitude,        
      longitude,
      additionalDetails
    });

    return {
      message: 'Report created successfully',
      report
    };
  }

  // Get user's reports
static async getUserReports(userId) {
  console.log('📋 Service: Getting reports for user:', userId);
  
  const reports = await ReportModel.getUserReports(userId);
  
  console.log('📋 Service: Retrieved', reports.length, 'reports');
  
  return {
    message: 'Reports retrieved successfully',
    count: reports.length,
    reports
  };
}

  // Get single report
  static async getReportById(userId, reportId) {
    const report = await ReportModel.getReportById(reportId);
    
    if (!report) {
      throw { status: 404, message: 'Report not found' };
    }

    // Check if report belongs to user
    if (report.userId.toString() !== userId.toString()) {
      throw { status: 403, message: 'Access denied' };
    }

    return {
      message: 'Report retrieved successfully',
      report
    };
  }

  // Get user statistics
  static async getUserStats(userId) {
    const stats = await ReportModel.getUserStats(userId);
    return {
      message: 'Statistics retrieved successfully',
      stats
    };
  }
}

module.exports = ReportService;