const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    // Get token from request header
    const token = req.header("Authorization");

    // Check if token exists
    if (!token) {
        return res.status(401).json({
            message: "Access Denied. No Token Provided."
        });
    }

    try {

        // Verify token
        const verified = jwt.verify(token, process.env.JWT_SECRET);

        // Save user data in request
        req.user = verified;

        next();

    } catch (error) {

        res.status(401).json({
            message: "Invalid Token"
        });

    }

};

module.exports = auth;