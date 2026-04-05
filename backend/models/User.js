const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  birthDetails: {
    date: String,
    time: String,
    place: String,
    lat: Number,
    lng: Number
  },
  plan: { type: String, default: "free" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", userSchema);