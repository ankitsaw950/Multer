import multer from "multer";
import path from "path";

// ------------------------------
// 1️⃣ Disk Storage Configuration
// ------------------------------

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/uploads/"); // folder to save the file
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

// ------------------------------
// 2️⃣ File Filter (Validation)
// ------------------------------

const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "image/jpg"];

  if (!allowed.includes(file.mimetype)) {
    cb(new Error("Only JPG,PNG files are allowed"), false);
  } else {
    cb(null, true);
  }
};

// ------------------------------
// 3️⃣ Upload Limits
// ------------------------------

const limits = {
  fileSize: 3 * 1024 * 1024, // 3 MB
};

// ------------------------------
// 4️⃣ Multer instance
// ------------------------------

export const upload = multer({
  storage,
  fileFilter,
  limits,
});

// ------------------------------
// 5️⃣ Memory Storage (for cloud upload)
// ------------------------------

export const memoryUpload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits,
});
