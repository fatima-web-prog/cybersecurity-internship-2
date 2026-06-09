const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,                   // Allow only 5 requests
    message: "Too many login attempts. Please try again later."
});

module.exports = loginLimiter;