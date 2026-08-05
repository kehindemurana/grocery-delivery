import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

// Ensure environment variables are loaded
dotenv.config();

// 1. Configure Cloudinary using your .env credentials
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * Helper to upload a file Buffer (from Multer memoryStorage) directly to Cloudinary
 * 
 * @param fileBuffer - Raw file buffer from req.file.buffer
 * @param folder - Target folder name in your Cloudinary media library
 * @returns UploadApiResponse containing secure_url, public_id, etc.
 */


/**
 * Helper to delete a file from Cloudinary by its public ID
 */
export const deleteFromCloudinary = async (publicId: string): Promise<any> => {
  return await cloudinary.uploader.destroy(publicId);
};

export default cloudinary;