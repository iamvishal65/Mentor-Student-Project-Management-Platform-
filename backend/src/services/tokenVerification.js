const jwt = require("jsonwebtoken");
module.exports = function verifyToken(token) {
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    throw new UnauthorizedException("Invalid or expired token");
  }
};
