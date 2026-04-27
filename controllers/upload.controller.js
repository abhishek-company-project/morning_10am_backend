// controllers/upload.controller.js

export const uploadImage = async (req, res) => {
  try {
    // Normalize files (single → array)
    let files = [];

    if (req.file) {
      files = [req.file]; // single upload
    } else if (req.files) {
      files = req.files; // multiple upload
    }

    if (!files.length) {
      return res.status(400).json({
        message: "No files uploaded"
      });
    }

    // Base URL
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    // Prepare response
    const uploadedFiles = files.map(file => ({
      originalName: file.originalname,
      fileName: file.filename,
      url: `${baseUrl}/uploads/${file.filename}`
    }));

    // 👉 If you want to save in DB, do it here
    // await ImageModel.insertMany(uploadedFiles);

    return res.status(200).json({
      message: "Upload successful",
      data: uploadedFiles
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};