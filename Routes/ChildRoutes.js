const express = require("express");
const router = express.Router();
const Child = require("../models/Child");

// GET all children
router.get("/", async (req, res) => {
  try {
    const children = await Child.find();
    res.json(children);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE child
router.post("/", async (req, res) => {
  try {
    const child = new Child(req.body);
    await child.save();
    res.status(201).json(child);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE child
router.put("/:id", async (req, res) => {
  try {
    const updatedChild = await Child.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedChild);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE child
router.delete("/:id", async (req, res) => {
  try {
    await Child.findByIdAndDelete(req.params.id);
    res.json({ message: "Child deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;