import 'dart:convert';
import 'package:http/http.dart' as http;

class ReportService {
  // Base URL - use 10.0.2.2 for Android Emulator, localhost for Chrome
  static const String baseUrl = 'http://10.0.2.2:5000/api/reports';

  // Create new report with file upload
  static Future<Map<String, dynamic>> createReport({
    required String token,
    required Map<String, dynamic> reportData,
    String? imagePath, // Optional image file path
  }) async {
    try {
      var request = http.MultipartRequest('POST', Uri.parse(baseUrl));
      
      // Add authorization header
      request.headers['Authorization'] = 'Bearer $token';
      
      // Add image file if provided
      if (imagePath != null && imagePath.isNotEmpty) {
        var file = await http.MultipartFile.fromPath('evidence', imagePath);
        request.files.add(file);
      }
      
      // Add all other fields
      reportData.forEach((key, value) {
        if (value != null) {
          request.fields[key] = value.toString();
        }
      });
      
      // Send request
      var streamedResponse = await request.send();
      var response = await http.Response.fromStream(streamedResponse);
      
      final data = json.decode(response.body);
      return data;
    } catch (e) {
      return {
        'success': false,
        'message': 'Network error: ${e.toString()}'
      };
    }
  }

  // Get user's reports
  static Future<Map<String, dynamic>> getUserReports({
    required String token,
  }) async {
    try {
      final response = await http.get(
        Uri.parse(baseUrl),
        headers: {
          'Authorization': 'Bearer $token',
        },
      );

      final data = json.decode(response.body);
      return data;
    } catch (e) {
      return {
        'success': false,
        'message': 'Network error: ${e.toString()}'
      };
    }
  }

  // Get user statistics
  static Future<Map<String, dynamic>> getUserStats({
    required String token,
  }) async {
    try {
      final response = await http.get(
        Uri.parse('$baseUrl/stats'),
        headers: {
          'Authorization': 'Bearer $token',
        },
      );

      final data = json.decode(response.body);
      return data;
    } catch (e) {
      return {
        'success': false,
        'message': 'Network error: ${e.toString()}'
      };
    }
  }
}