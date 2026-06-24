const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    childId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Child",
    },

    date: Date,

    status: {
      type: String,
      enum: ["Present", "Absent"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Attendance",
  attendanceSchema
);