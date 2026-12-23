const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, default: "", trim: true, maxlength: 25000 },
    category: { type: String, default: "ทั่วไป", trim: true, maxlength: 50 },
    price: { type: Number, required: true, min: 0 },
    stock: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "จำนวนสต็อกต้องเป็นจำนวนเต็ม",
      },
    },
    imageUrl: { type: String, default: "", trim: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
