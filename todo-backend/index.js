require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const todoRoutes = require("./routes/todos");

const app = express();

app.use(cors()); // allows your Vercel-hosted React frontend to call this API
app.use(express.json()); // lets us read JSON request bodies (req.body)

// Simple health check route
app.get("/", (req, res) => {
  res.json({ message: "Todo API is running (NeDB storage)" });
});

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// Catch-all error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
