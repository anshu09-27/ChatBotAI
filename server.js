const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const colors = require("colors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorMiddleware");

// Load env
dotenv.config();

// Connect to MongoDB
connectDB();

// Express app
const app = express();

// Middlewares
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Routes
app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/openai", require("./routes/openaiRoutes")); // must exist

// Test API
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend works!" });
});

// Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () =>
  console.log(`🔥 Server running on port ${PORT}`.bgCyan.white)
);
