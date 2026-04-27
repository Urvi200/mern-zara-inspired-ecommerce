const router = require("express").Router();
const Order = require("../models/Order");

// Create order
router.post("/", async (req, res) => {
  res.json(await Order.create(req.body));
});

// Update status
router.put("/:id/status", async (req, res) => {
  res.json(await Order.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// Update location
router.put("/:id/location", async (req, res) => {
  res.json(await Order.findByIdAndUpdate(req.params.id, { location: req.body }, { new: true }));
});

// Return request
router.put("/:id/return", async (req, res) => {
  res.json(await Order.findByIdAndUpdate(req.params.id, { returnStatus: "Requested" }));
});

module.exports = router;