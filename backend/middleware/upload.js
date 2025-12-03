import multer from "multer";
import path from "path";

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    // Generate unique filename
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, "product-" + uniqueSuffix + path.extname(file.originalname));
  },
});

// File filter (hanya image)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("INVALID_FILE_TYPE"), false);
  }
};

// Create multer instance
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // Max 5MB
  },
});

// Error handling middleware
export const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    // Multer-specific errors
    if (err.code === "LIMIT_FILE_SIZE") {
      const fileSize = req.file
        ? (req.file.size / (1024 * 1024)).toFixed(2)
        : "Unknown";
      return res.status(400).json({
        success: false,
        message: "File too large",
        details: {
          maxSize: "5 MB",
          yourFileSize: fileSize + " MB",
          error: "Image size exceeds the maximum allowed size of 5MB",
        },
      });
    }

    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({
        success: false,
        message: "Unexpected field",
        details: {
          error: 'Unexpected file field. Use "image" as the field name.',
        },
      });
    }

    // Other multer errors
    return res.status(400).json({
      success: false,
      message: "File upload error",
      details: {
        error: err.message,
      },
    });
  }

  // Custom file filter errors
  if (err.message === "INVALID_FILE_TYPE") {
    return res.status(400).json({
      success: false,
      message: "Invalid file type",
      details: {
        allowedTypes: "JPEG, JPG, PNG, GIF, WEBP",
        error: "Only image files are allowed",
      },
    });
  }

  // Pass to next error handler
  next(err);
};

export default upload;
