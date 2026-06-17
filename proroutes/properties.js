const express = require("express");
const Property = require("../promodels/Property");
const router = express.Router();

// Create a new property
router.post("/", async (req, res) => {
  try {
    const data = req.body;

    if (!data || !Array.isArray(data.images) || data.images.length === 0) {
      return res.status(400).json({ error: "Please include at least 1 image." });
    }

    if (data.price !== undefined) data.price = Number(data.price);

    const created = await Property.create(data);
    return res.status(201).json({ message: "Property uploaded", property: created });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Get all properties
router.get("/", async (_req, res) => {
  try {
    const list = await Property.find().sort({ createdAt: -1 });
    return res.json(list);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});
// ✅ Delete a property by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Property.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Property not found" });
    }
    res.json({ message: "Property deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
