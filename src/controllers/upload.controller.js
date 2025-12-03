export const uploadSingleFile = (req, res) => {
  try {

    console.log("hello")

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    console.log("Request file contain : ",req.file)

    return res.status(200).json({
      success: true,
      message: "File Uploaded successfully",
      file: req.file,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error , upload nahi huwa hai ",
    });
  }
};

// ------------------------------
// For cloud upload (memory buffer)
// ------------------------------

export const uploadToCloud = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // req.file.buffer ---> this contains the raw file data
    // upload this buffer to cloudinary , s3, firebase ,etc

    console.log("Request file : " ,req.file.buffer)

    return res.status(200).json({
      message: "File received , ready to upload to cloud",
      fileSize: req.file.size,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const uploadMultipleFiles = (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded",
      });
    }

    console.log("Request files contain : ",req.files)

    req.files.forEach(file=>{
        console.log("Request files contain : ",file.buffer)
    })

    return res.status(200).json({
      success: true,
      message: "Multiple files uploaded successfully",
      files: req.files, // array of file objects
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error while uploading multiple files",
    });
  }
};