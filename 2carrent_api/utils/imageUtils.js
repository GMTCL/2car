const fs = require('fs');
const path = require('path');

class ImageUtils {
  constructor() {
    this.allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    this.maxFileSize = 5 * 1024 * 1024; // 5MB
    this.baseUrl = process.env.BASE_IMG || '';
  }

  /**
   * Validate if file is a valid image
   * @param {Object} file - Express file upload object
   * @returns {boolean}
   */
  isValidImage(file) {
    return file && this.allowedTypes.includes(file.mimetype);
  }

  /**
   * Validate file size
   * @param {Object} file - Express file upload object
   * @returns {boolean}
   */
  isValidSize(file) {
    return file && file.size <= this.maxFileSize;
  }

  /**
   * Create directory if it doesn't exist
   * @param {string} dirPath - Directory path
   */
  ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  /**
   * Generate unique filename
   * @param {string} prefix - Filename prefix
   * @param {string} extension - File extension (default: jpg)
   * @returns {string}
   */
  generateUniqueFilename(prefix = 'image', extension = 'jpg') {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2);
    return `${prefix}_${timestamp}_${random}.${extension}`;
  }

  /**
   * Save single image file
   * @param {Object} file - Express file upload object
   * @param {string} subPath - Subdirectory (e.g., 'car', 'category')
   * @param {string} prefix - Filename prefix
   * @returns {Promise<string>} - Returns relative path of saved image
   */
  async saveImage(file, subPath = 'uploads', prefix = 'image') {
    if (!this.isValidImage(file)) {
      throw new Error('Invalid image file type. Only JPG, PNG and GIF are allowed.');
    }

    if (!this.isValidSize(file)) {
      throw new Error(`File size too large. Maximum size is ${this.maxFileSize / (1024 * 1024)}MB.`);
    }

    // Create upload directory
    const uploadDir = path.join(__dirname, '../public', subPath);
    this.ensureDirectoryExists(uploadDir);

    // Generate filename
    const filename = this.generateUniqueFilename(prefix);
    const relativePath = `/${subPath}/${filename}`;
    const fullPath = path.join(uploadDir, filename);

    // Save file
    await file.mv(fullPath);
    return relativePath;
  }

  /**
   * Save multiple image files
   * @param {Array|Object} files - Single file or array of files
   * @param {string} subPath - Subdirectory
   * @param {string} prefix - Filename prefix
   * @returns {Promise<Array>} - Returns array of relative paths
   */
  async saveImages(files, subPath = 'uploads', prefix = 'image') {
    if (!files) return [];

    const fileArray = Array.isArray(files) ? files : [files];
    const savedPaths = [];

    for (const file of fileArray) {
      try {
        if (this.isValidImage(file)) {
          const savedPath = await this.saveImage(file, subPath, prefix);
          savedPaths.push(savedPath);
        }
      } catch (error) {
        console.error('Error saving image:', error.message);
        // Continue with other files instead of failing completely
      }
    }

    return savedPaths;
  }

  /**
   * Delete image file
   * @param {string} imagePath - Relative path of image
   * @returns {boolean} - Success status
   */
  deleteImage(imagePath) {
    try {
      if (!imagePath) return true;
      
      const fullPath = path.join(__dirname, '../public', imagePath);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
        return true;
      }
      return true; // File doesn't exist, consider as success
    } catch (error) {
      console.error('Error deleting image:', error.message);
      return false;
    }
  }

  /**
   * Delete multiple images
   * @param {Array} imagePaths - Array of relative paths
   * @returns {boolean} - Success status
   */
  deleteImages(imagePaths) {
    if (!Array.isArray(imagePaths)) return true;

    let allSuccess = true;
    for (const imagePath of imagePaths) {
      const result = this.deleteImage(imagePath);
      if (!result) allSuccess = false;
    }
    return allSuccess;
  }

  /**
   * Generate full URL for image
   * @param {string} imagePath - Relative path
   * @returns {string|null}
   */
  generateImageUrl(imagePath) {
    if (!imagePath) return null;
    // Ensure proper concatenation with slash
    return this.baseUrl + (imagePath.startsWith('/') ? imagePath : '/' + imagePath);
  }

  /**
   * Generate full URLs for multiple images
   * @param {Array} imagePaths - Array of relative paths
   * @returns {Array}
   */
  generateImageUrls(imagePaths) {
    if (!Array.isArray(imagePaths)) return [];
    return imagePaths.map(path => this.generateImageUrl(path)).filter(Boolean);
  }

  /**
   * Parse image path from database (handles both string and JSON)
   * @param {string|Array} imagePath - Database image path value
   * @returns {Array}
   */
  parseImagePaths(imagePath) {
    if (!imagePath) return [];
    if (Array.isArray(imagePath)) return imagePath;
    
    try {
      return JSON.parse(imagePath);
    } catch (error) {
      // If it's not JSON, treat as single path
      return [imagePath];
    }
  }

  /**
   * Prepare image paths for database storage
   * @param {Array} imagePaths - Array of image paths
   * @returns {string}
   */
  stringifyImagePaths(imagePaths) {
    if (!Array.isArray(imagePaths)) return null;
    if (imagePaths.length === 0) return null;
    return JSON.stringify(imagePaths);
  }
}

module.exports = new ImageUtils();