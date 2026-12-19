const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      enum: ["google", "line"],
      required: true,
    },
    providerId: {
      type: String,
      required: true,
    },
    displayName: {
      type: String,
      required: true,
      trim: true,
    },
    nickname: {
      type: String,
      trim: true,
      default: "",
    },
    email: {
      type: String,
      trim: true,
      default: "",
    },
    avatarUrl: {
      type: String,
      default: "",
    },
    savedPhone: { type: String, default: "" },
    savedAddress: { type: String, default: "" },
    savedPostalCode: { type: String, default: "" },
  },
  { timestamps: true },
);

customerSchema.index({ provider: 1, providerId: 1 }, { unique: true });

module.exports = mongoose.model("Customer", customerSchema);
