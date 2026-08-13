require("dotenv").config();

const express = require("express");
const connectDB = require("./server/db");

const logger = require("./server/middleware/logger");
const errorHandler = require("./server/middleware/errorHandler");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public"));
app.use(logger);

// Database
connectDB();

// Routes
app.use("/api", require("./server/routes/noteRoutes"));
app.use("/api/auth", require("./server/routes/authRoutes"));

// Home
app.get("/", (req, res) => {
    res.json({
        message: "yeahh"
    });
});

// Error handler MUST come after routes
app.use(errorHandler);

// Start server
app.listen(5000, () => {
    console.log("the app is working");
});