const cloudinary = require('../config/cloudinary');
const fs = require('fs');

class ImageService {
  // Upload image to Cloudinary
  static async uploadImage(filePath) {
    try {
      // Upload to Cloudinary
      const result = await cloudinary.uploader.upload(filePath, {
        folder: 'evigilance/violations',
        resource_type: 'auto', // Supports images and videos
        upload_preset: process.env.CLOUDINARY_UPLOAD_PRESET
      });

      // Delete local file after upload
      fs.unlinkSync(filePath);

      return {
        url: result.secure_url,
        publicId: result.public_id
      };
    } catch (error) {
      // Delete local file if upload fails
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      throw error;
    }
  }

  // Delete image from Cloudinary
  static async deleteImage(publicId) {
    try {
      const result = await cloudinary.uploader.destroy(publicId);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ImageService;