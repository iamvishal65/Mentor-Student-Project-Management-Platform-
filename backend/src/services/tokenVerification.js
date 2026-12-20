const jwt = require("jsonwebtoken");
const { UnauthorizedException } = require("../utils/app.error");
module.exports = function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    console.log("JWT verification error:", error.name);
        console.log("JWT error message:", error.message);
    throw new UnauthorizedException("Invalid or expired token");
  }
};
