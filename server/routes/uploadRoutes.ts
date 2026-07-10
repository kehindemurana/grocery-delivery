import express, { Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';
import cloudinary from 'config/cloudinary.js';

const uploadRouter = express.Router();

// 1. Define where and how files should be saved
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Make sure this folder exists in your project root!
  },
  filename: (req, file, cb) => {
    // Generates a unique name: fieldname-timestamp.extension (e.g., image-1718293821.jpg)
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// 2. Filter to ensure only images are allowed
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only images (.jpeg, .jpg, .png, .webp, .gif) are allowed!'));
  }
};

// 3. Initialize Multer configuration
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // Limit files to 5MB max
});

// 4. The upload endpoint (Protected: Auth + Admin required)
// 'image' is the key/name expected from the frontend form data
uploadRouter.post('/', auth, admin, upload.single('image'),async (req: Request, res: Response): void => {
    try{
  if (!req.file) {
     return
    res.status(400).json({ message: 'No file uploaded or file rejected by validation' });
   
  }
  const b64 = Buffer.from(req.from(req.file.buffer).toString('base64'))
  const dataURI = 'data:' + req.file.mimetype + 'base64' + b64;
  const result = await cloudinary.uploader.upload(dataURI, {folder: 'grocery-delivery', 
    resource_type: 'auto'
  })
  res.json({url:result.secure_url})

  // Normalize path formatting backslashes for cross-platform safety
  const filePath = req.file.path.replace(/\\/g, '/');

  // Return the path string so the frontend can save it back to the product details setup
  res.status(200).json({
    message: 'Image uploaded successfully',
    url: `/${filePath}` 
  });
   }catch(error: any){
    res.status(500).json({message:error.message})
   }
});

export default uploadRouter;