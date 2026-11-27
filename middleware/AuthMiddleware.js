
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// CHECK USER AUTHENTICATION
const verifyToken = async (req, res, next) => {
  try {
    // Get token from request header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. Please login first."
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify JWT token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find the user in MongoDB
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User account not found."
      });
    }

    // Attach current user details to request
    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
};


// CHECK NORMAL USER ROLE
const verifyUser = (req, res, next) => {
  if (!req.user || req.user.role !== "user") {
    return res.status(403).json({
      message: "Access denied. User permission required."
    });
  }

  next();
};


// CHECK ADMIN ROLE
const verifyAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied. Admin permission required."
    });
  }

  next();
};


module.exports = {
  verifyToken,
  verifyUser,
  verifyAdmin
};
