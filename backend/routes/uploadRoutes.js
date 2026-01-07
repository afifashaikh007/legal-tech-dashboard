const express = require("express");
const multer = require("multer");

const router = express.Router();

/* ---------- FILE STORAGE ---------- */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });




const aiVerifyDocument = require("../utils/aiVerifyDocument");

router.post("/upload", upload.single("document"), async (req, res) => {
    console.log("REQ BODY:", req.body);
    console.log("REQ FILE:", req.file);
  
    if (!req.file) {
      return res.status(400).json({
        status: "Failed",
        details: ["File upload failed"],
      });
    }
  
    const { expiryDate, number, email } = req.body;
  
    try {
      const aiResult = await aiVerifyDocument({
        filename: req.file.originalname,
        number,
        expiryDate,
      });
  
      // Simulated email (for assignment)
      console.log("📧 EMAIL (SIMULATED)");
      console.log("To:", email);
      console.log("Verification Result:", aiResult);
  
      res.json(aiResult);
    } catch (err) {
      console.error("AI ERROR FULL:", err);
      res.status(500).json({
        status: "Failed",
        details: [err.message || "AI verification error"],
      });
    }
  });
  

  
module.exports = router;
