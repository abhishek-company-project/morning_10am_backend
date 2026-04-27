// routes/upload.routes.js
import express from 'express';
const router = express.Router();
import { upload } from '../middlewares/multer.js';
import { uploadImage } from '../controllers/upload.controller.js';

// Single image
router.post('/single', upload.single('image'), uploadImage);

// Multiple images
router.post('/multiple', upload.array('images', 5), uploadImage);

export default router;