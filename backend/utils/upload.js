// backend/utils/upload.js (NEW: Using Local Disk Storage to AVOID CLOUDINARY CRASH)

const multer = require('multer');

// Define the storage configuration for saving files to the local 'uploads' directory
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // cb(error, destination_path)
        cb(null, 'uploads/'); 
    },
    filename: function (req, file, cb) {
        // cb(error, filename)
        // Use the original filename + current timestamp to ensure uniqueness
        cb(null, Date.now() + '-' + file.originalname);
    }
});

// Initialize Multer upload middleware
// We only accept images and limit the file size
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB file size limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(null, false);
        }
    }
});

module.exports = upload;