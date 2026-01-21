const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const { createDiagnostic } = require("../controllers/diagnosticController");

router.post(
  "/diagnostic",
  upload.single("image"),
  createDiagnostic
);

module.exports = router;
