const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  products: Array,
  total: Number,
  status: { type: String, default: "Processing" },
  location: { lat: Number, lng: Number },
  returnStatus: { type: String, default: "None" }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);