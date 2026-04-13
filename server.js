const express = require("express");
const jwt = require("jsonwebtoken");

const logger = require("./middleware/logger");
const auth = require("./middleware/auth");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(express.json());

// 🔹 Apply Logging Middleware (global)
app.use(logger);

// 🔹 Public Route
app.get("/", (req, res) => {
    res.send("Public Route");
});

// 🔹 Generate Token (for testing)
app.get("/login", (req, res) => {
    const user = { id: 1, name: "Muskan" };
    const token = jwt.sign(user, "secretkey");
    res.json({ token });
});

// 🔹 Protected Route
app.get("/protected", auth, (req, res) => {
    res.send("Protected Route Accessed");
});

// 🔹 Error Route
app.get("/error", (req, res) => {
    throw new Error("Test Error");
});

// 🔹 Error Middleware (always last)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});