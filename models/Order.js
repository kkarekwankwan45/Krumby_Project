const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "จำนวนสินค้าต้องเป็นจำนวนเต็ม",
      },
    },
    unitPrice: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      default: null,
    },
    customerName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    address: { type: String, required: true, trim: true, maxlength: 300 },
    postalCode: { type: String, required: true, trim: true, maxlength: 10 },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "คำสั่งซื้อต้องมีสินค้าอย่างน้อย 1 รายการ",
      },
    },
    subtotal: { type: Number, default: 0, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    couponCode: { type: String, default: "", trim: true, maxlength: 30 },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: [
        "pending",
        "preparing",
        "shipped",
        "cancel_requested",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },
    previousStatus: { type: String, default: "", trim: true, maxlength: 30 },
    cancelReason: { type: String, default: "", trim: true, maxlength: 250 },
    cancelRequestedAt: { type: Date, default: null },
    cancelledAt: { type: Date, default: null },
    customerConfirmedAt: { type: Date, default: null },
    courier: { type: String, default: "", trim: true, maxlength: 50 },
    trackingNumber: { type: String, default: "", trim: true, maxlength: 80 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
