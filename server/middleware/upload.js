const multer = require('multer');
const ErrorResponse = require('../utils/errorResponse');

// Store files in RAM as Buffer objects (no temp files on disk)
const storage = multer.memoryStorage();

// Allow only images and PDFs (for resume)
const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
        'application/pdf'
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(
            new ErrorResponse(
                'Invalid file type. Only JPEG, PNG, WEBP images and PDF files are allowed.',
                400
            ),
            false
        );
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5 MB max per file
    }
});

module.exports = upload;