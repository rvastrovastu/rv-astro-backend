require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const kundaliRoutes = require("./routes/kundali");
const aiRoutes = require("./routes/ai");
const userRoutes = require("./routes/user");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/kundali", kundaliRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/user", userRoutes);

app.get("/", (req, res) => res.send("RV Astro SaaS API 🚀"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));