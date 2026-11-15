const verifyToken = require("../services/tokenVerification");
const { UnauthorizedException } = require("../utils/app.error");

module.exports = function tokenVerification(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return next(new UnauthorizedException("Authentication required"));
  }
  const payload = verifyToken(token);
  req.token = payload;
  next();
};
