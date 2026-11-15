const HTTPSTATUS = require("../config/http.config");
const userModel = require("../models/User.model");
const {
  ConflictException,
  UnauthorizedException,
} = require("../utils/app.error");
const { hashedPassword } = require("../utils/hashPassword.util");
const { comparePassword } = require("../utils/hashPassword.util");

async function checkEmail(email) {
  return await userModel.findOne({email});
}

async function checkUserName(userName) {
  return await userModel.findOne({ userName });
}

async function createUser({ name, userName, email, password }) {
  const catchDuplicate = await checkEmail(email);
  if (catchDuplicate) {
    throw new ConflictException("email already registered");
  }

  const catchDuplicateUserName = await checkUserName(userName);
  if (catchDuplicateUserName) {
    throw new ConflictException("userName already taken");
  }
  const hashPassword = await hashedPassword(password);

  const newUser = await userModel.create({
    name,
    userName,
    email,
    password: hashPassword,
  });
  return newUser;
}

async function authenticateUser( {email, password} ) {
  
  const user = await checkEmail(email);
  if (!user) {
    throw new UnauthorizedException("Invalid email or password");
  }
  const isPasswordCorrect = await comparePassword(password, user.password);
  if (!isPasswordCorrect) {
    throw new UnauthorizedException("Invalid email or password");
  }

  return user;
}

async function checkLoggedIn(userId) {
  const user = await userModel.findById(userId);
  if (!user) {
    throw new UnauthorizedException("Invalid or expired session");
  }
  return user;
}

async function roleAddition(userId, role) {
  const confirm = await userModel.find({ userId }, role);
  if (!confirm) {
    const err = new Error("user not registered");
    err.statusCode = 409;
    throw err;
  }
  await userModel.findByIdAndUpdate(userId, {
    $addToSet: { roles: role },
  });
}

module.exports = {
  createUser,
  checkEmail,
  authenticateUser,
  checkLoggedIn,
  roleAddition,
};
