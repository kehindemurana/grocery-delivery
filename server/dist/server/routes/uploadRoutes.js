import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
const uploadRouter = express.Router();
// 1. Configure Multer Memory Storage
const storage = multer.memoryStorage();
// 2. File Filter (Restrict to images only)
const fileFilter = (_req, file, cb) => {
    const allowedMimeTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
    ];
    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    }
    else {
        cb(new Error("Invalid file type. Only JPEG, JPG, PNG, and WEBP are allowed."));
    }
};
// 3. Initialize Multer upload instance (5MB size limit)
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
});
// POST /api/upload
// Handles single image uploads under the form field name "image"
uploadRouter.post("/", 
// Middleware: Multer execution wrapper with async/try-catch
async (req, res, next) => {
    try {
        await new Promise((resolve, reject) => {
            upload.single("image")(req, res, (err) => {
                if (err) {
                    return reject(err);
                }
                resolve();
            });
        });
        next();
    }
    catch (err) {
        if (err instanceof multer.MulterError) {
            if (err.code === "LIMIT_FILE_SIZE") {
                return res.status(400).json({
                    success: false,
                    message: "File size exceeds the 5MB limit.",
                });
            }
            return res.status(400).json({
                success: false,
                message: err.message,
            });
        }
        return res.status(400).json({
            success: false,
            message: err.message || "An error occurred during file upload.",
        });
    }
}, 
// Main Route Handler
async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No image file provided.",
            });
        }
        // 1. Convert the file buffer into a Data URI (Base64 string)
        const b64 = req.file.buffer.toString("base64");
        const dataURI = `data:${req.file.mimetype};base64,${b64}`;
        // 2. Upload the Base64 Data URI directly using Cloudinary's SDK
        const cloudinaryResult = await cloudinary.uploader.upload(dataURI, {
            folder: "grocery-deliveryy",
            resource_type: "auto",
        });
        // 3. Return the response with Cloudinary details
        return res.status(200).json({
            success: true,
            message: "File uploaded successfully to Cloudinary.",
            url: cloudinaryResult.secure_url,
            public_id: cloudinaryResult.public_id,
            file: {
                originalname: req.file.originalname,
                mimetype: req.file.mimetype,
                size: req.file.size,
            },
        });
    }
    catch (error) {
        console.error("Error in upload controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error during upload.",
        });
    }
});
export default uploadRouter;
