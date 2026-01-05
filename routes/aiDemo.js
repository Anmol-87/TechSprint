const express = require("express");
const router = express.Router();

// Fake AI generator for demo
function generateReuseSuggestion(wasteType, subcategory, qty) {
  // For demo purposes, returns multi-line suggestions
  return [
    `${wasteType} waste like ${subcategory} can be reused in eco-friendly ways:`,
    `1. Use for DIY crafts.`,
    `2. Donate clean ${subcategory} to recycling centers.`,
    `3. Create planters or storage containers.`,
    `4. Upcycle into small home items.`,
    `5. Avoid burning ${subcategory}, it’s toxic.`,
    `6. Teach others about reusing ${wasteType}.`,
    `7. Make school or community projects.`,
    `8. Reduce single-use ${wasteType}.`,
    `9. Small actions save the environment.`
  ].join("\n");
}

// Render page
router.get("/", (req, res) => {
  res.render("aiDemo");
});

// Generate suggestion
router.post("/generate", (req, res) => {
  const { wasteType, subcategory, quantity } = req.body;
  if (!wasteType || !subcategory || !quantity) {
    return res.status(400).json({ success: false, message: "Missing input" });
  }

  const suggestion = generateReuseSuggestion(wasteType, subcategory, quantity);
  // Simulate thinking time
  setTimeout(() => {
    res.json({ success: true, suggestion });
  }, 1500);
});

module.exports = router;