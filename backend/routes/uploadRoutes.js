const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const upload = require('../middlewares/upload');
const { protect } = require('../middlewares/auth');
const cloudinary = require('../config/cloudinary');

// @desc    Upload file (Cloudinary CDN with local static disk fallback)
// @route   POST /api/upload
// @access  Private
router.post('/', protect, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file was provided for upload.' });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    // Check if Cloudinary is fully configured in environment
    const isCloudinaryConfigured = cloudName && apiKey && apiSecret;

    if (isCloudinaryConfigured) {
      console.log(`[UPLOAD] Cloudinary detected. Dispatched "${req.file.filename}" to CDN...`);
      
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'house_of_set',
        resource_type: 'auto'
      });

      // Safely delete local temporary file after upload
      try {
        fs.unlinkSync(req.file.path);
        console.log(`[UPLOAD] Deleted local temp cache file: ${req.file.path}`);
      } catch (err) {
        console.error(`[UPLOAD] Error unlinking local file: ${err.message}`);
      }

      return res.status(200).json({
        success: true,
        message: 'File successfully uploaded to Cloudinary CDN.',
        url: result.secure_url,
        publicId: result.public_id
      });
    } else {
      console.log(`[UPLOAD] Cloudinary not configured. Serving local static fallback for: ${req.file.filename}`);
      
      // Construct fully qualified local asset URL
      const protocol = req.protocol;
      const host = req.get('host');
      const localUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

      return res.status(200).json({
        success: true,
        message: 'File successfully cached to local disk storage fallback.',
        url: localUrl
      });
    }
  } catch (error) {
    // Make sure we clean up the file if an error occurred during Cloudinary upload
    if (req.file && fs.existsSync(req.file.path)) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error(`[UPLOAD] Error cleaning up file after failure: ${err.message}`);
      }
    }
    next(error);
  }
});

module.exports = router;
