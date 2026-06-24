const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const childRoutes = require("./routes/childRoutes");
app.use("/api/children", childRoutes);

// MongoDB
mongoose.connect("mongodb://localhost:27017/daycare")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});