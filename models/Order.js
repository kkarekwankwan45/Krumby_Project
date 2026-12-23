const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: { type: String, required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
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
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    postalCode: { type: String, required: true, trim: true },
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, default: 0 },
    couponCode: { type: String, default: "" },
    discount: { type: Number, default: 0 },
    pointsRedeemed: { type: Number, default: 0 },
    pointsDiscount: { type: Number, default: 0 },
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
    previousStatus: { type: String, default: "" },
    cancelReason: { type: String, default: "", trim: true },
    cancelRequestedAt: { type: Date, default: null },
    cancelledAt: { type: Date, default: null },
    customerConfirmedAt: { type: Date, default: null },
    courier: { type: String, default: "", trim: true },
    trackingNumber: { type: String, default: "", trim: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
