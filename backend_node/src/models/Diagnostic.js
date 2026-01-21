const mongoose = require("mongoose");

const diagnosticSchema = new mongoose.Schema({
  plante: String,
  maladie: String,
  confiance: Number,
  image: String,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Diagnostic", diagnosticSchema);
