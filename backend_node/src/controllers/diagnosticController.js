const Diagnostic = require("../models/Diagnostic");

exports.createDiagnostic = async (req, res) => {
  try {
    // MOCK IA (Sprint 1)
    const result = {
      plante: "Olivier",
      maladie: "Feuille saine",
      confiance: 0.92
    };

    const diagnostic = new Diagnostic({
      ...result,
      image: req.file.filename
    });

    await diagnostic.save();

    res.status(201).json(diagnostic);
  } catch (error) {
    res.status(500).json({ message: "Erreur diagnostic" });
  }
};
