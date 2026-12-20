const verifyToken = require("../services/tokenVerification");
const { UnauthorizedException } = require("../utils/app.error");

module.exports = function tokenVerification(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    console.log("All cookies:", req.cookies);
    console.log("Token:", req.cookies?.token);
    console.log("Token type:", typeof req.cookies?.token);
    return next(new UnauthorizedException("Authentication required"));
  }
  const payload = verifyToken(token);
  req.user = payload;
  next();
};
