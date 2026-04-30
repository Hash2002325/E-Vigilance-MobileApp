const Report = require('./schemas/reportSchema');

class ReportModel {
  // Create new report
  static async createReport(reportData) {
    try {
      const report = new Report(reportData);
      await report.save();
      
      return {
        id: report._id,
        userId: report.userId,
        evidencePath: report.evidencePath,
        vehicleType: report.vehicleType,
        vehicleNumber: report.vehicleNumber,
        vehicleModel: report.vehicleModel,
        dateTime: report.dateTime,
        issueType: report.issueType,
        location: report.location,
        latitude: report.latitude,
        longitude: report.longitude,
        additionalDetails: report.additionalDetails,
        status: report.status,
        createdAt: report.createdAt
      };
    } catch (error) {
      throw error;
    }
  }

  // Get all reports for a user
static async getUserReports(userId) {
  try {
    console.log('🔍 Fetching reports for userId:', userId);
    
    const reports = await Report.find({ userId }).sort({ createdAt: -1 });
    
    console.log('📊 Found reports:', reports.length);
    
    return reports.map(report => ({
      id: report._id.toString(),
      userId: report.userId.toString(),
      evidencePath: report.evidencePath,
      vehicleType: report.vehicleType,
      vehicleNumber: report.vehicleNumber,
      vehicleModel: report.vehicleModel,
      dateTime: report.dateTime,
      issueType: report.issueType,
      location: report.location,
      latitude: report.latitude,
      longitude: report.longitude,
      additionalDetails: report.additionalDetails,
      status: report.status,
      createdAt: report.createdAt
    }));
  } catch (error) {
    console.error('❌ Error fetching reports:', error);
    throw error;
  }
}

  // Get single report by ID
  static async getReportById(reportId) {
    try {
      const report = await Report.findById(reportId);
      if (!report) return null;
      
      return {
        id: report._id,
        userId: report.userId,
        evidencePath: report.evidencePath,
        vehicleType: report.vehicleType,
        vehicleNumber: report.vehicleNumber,
        vehicleModel: report.vehicleModel,
        dateTime: report.dateTime,
        issueType: report.issueType,
        location: report.location,
        latitude: report.latitude,
        longitude: report.longitude,
        additionalDetails: report.additionalDetails,
        status: report.status,
        createdAt: report.createdAt
      };
    } catch (error) {
      throw error;
    }
  }

  // Get user statistics
  static async getUserStats(userId) {
    try {
      const total = await Report.countDocuments({ userId });
      const completed = await Report.countDocuments({ userId, status: 'Completed' });
      const inProgress = await Report.countDocuments({ userId, status: 'In Progress' });
      const rejected = await Report.countDocuments({ userId, status: 'Rejected' });
      
      return {
        total,
        completed,
        inProgress,
        rejected
      };
    } catch (error) {
      throw error;
    }
  }

  // Get all reports (for admin)
  static async getAllReports() {
    try {
      const reports = await Report.find().sort({ createdAt: -1 });
      
      return reports.map(report => ({
        id: report._id,
        userId: report.userId,
        evidencePath: report.evidencePath,
        vehicleType: report.vehicleType,
        vehicleNumber: report.vehicleNumber,
        vehicleModel: report.vehicleModel,
        dateTime: report.dateTime,
        issueType: report.issueType,
        location: report.location,
        latitude: report.latitude,
        longitude: report.longitude,
        additionalDetails: report.additionalDetails,
        status: report.status,
        createdAt: report.createdAt
      }));
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ReportModel;