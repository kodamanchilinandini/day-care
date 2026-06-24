const mongoose = require("mongoose");

const billingSchema = new mongoose.Schema(
  {
    childId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Child",
    },

    amount: Number,

    status: {
      type: String,
      enum: ["Paid", "Pending", "Overdue"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Billing",
  billingSchema
);