require("dotenv").config();

const express = require("express");
const loginLimiter = require("./ratelimiting");

const app = express();

app.use(express.json());

app.use("/login", loginLimiter);

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.get("/login", (req, res) => {
    res.send("Login Route");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});