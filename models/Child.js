const mongoose = require("mongoose");

const ChildSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: Number,
  gender: String,
  parentName: String,
  admissionDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Child", ChildSchema);