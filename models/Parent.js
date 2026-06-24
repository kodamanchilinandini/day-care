const mongoose = require("mongoose");

const ParentSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String
});

module.exports = mongoose.model("Parent", ParentSchema);