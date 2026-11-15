const HTTPSTATUS =require ("../config/http.config");
const asyncHandler =require("../middlewares/asyncHandler.middleware");
const { createNewProfile } = require("../services/profile.services");
const {
  createUser,
  authenticateUser,
  checkLoggedIn,
} = require("../services/auth.services");
const { createToken } = require("../utils/token.util");

 const Register = asyncHandler(async (req, res) => {
  const data = req.validatedData;
  console.log("REGISTER BODY:", req.body);
  const user = await createUser(data);
  await createNewProfile(data, user._id);
  res.status(HTTPSTATUS.CREATED).json({
    success: true,
    message: "User registered successfully",
  });
});

const Login = asyncHandler(async (req, res) => {
  const data = req.validatedData;
  const user = await authenticateUser(data);
  const token = createToken(user);

  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("token", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(HTTPSTATUS.ACCEPTED).json({
    message: "User logged in",
    success: true,
    userId: user._id,
  });
});

const loginCheck = asyncHandler(async (req, res) => {
  const userId = req.token.id;
  const user = await checkLoggedIn(userId);
  return res
    .status(HTTPSTATUS.ACCEPTED)
    .json({ success: true, user, message: "logged in" });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });
  return res.status(HTTPSTATUS.ACCEPTED).json({
    message: "Logged out successfully",
  });
});

module.exports = { Login,Register, loginCheck, logout };
