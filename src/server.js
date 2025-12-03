import express from "express";

import uploadRoutes from "./routes/upload.routes.js";

const app = express();

app.use(express.json());

app.use("/api/upload", uploadRoutes);

// Global Error Handling for Multer
app.use((err, req, res, next) => {
  if (err instanceof Error && err.message.includes("Only")) {
    return res.status(400).json({ success: false, message: err.message });
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      message: "File size is too large (max: 3MB)",
    });
  }

  return res.status(500).json({
    success: false,
    message: err.message,
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
