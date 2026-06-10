const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
app.use(express.json());

//  MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Model
const User = mongoose.model("User", {
  name: String
});

// API Routes
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.post("/api/users", async (req, res) => {
  const newUser = new User({ name: req.body.name });
  await newUser.save();
  res.json(newUser);
});

// Serve React build (for Azure later)
app.use(express.static(path.join(__dirname, "../client/build")));


// Start server
const PORT = 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));