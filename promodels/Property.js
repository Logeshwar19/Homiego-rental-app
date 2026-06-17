const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    ownerId: { type: String, required: true },   // ← IMPORTANT: ownerId must exist

    images: { type: [String], default: [] },
    bhk: String,
    price: Number,
    address: String,
    location: String,
    ownerName: String,
    phone: String,
    description: String,
    geo: {
      lat: Number,
      lng: Number,
    },

    booking: {
      customerId: { type: String, default: null },
      status: { type: String, default: "available" } // available | pending | accepted
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
