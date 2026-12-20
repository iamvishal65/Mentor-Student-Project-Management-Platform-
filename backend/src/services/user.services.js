import userModel from "../models/User.model";
import { BadRequestException } from "../utils/appError";

export const getCurrentUserService = async (userId) => {
  const user = await userModel.findById(userId)
    .populate("currentWorkspace")
    .select("-password");

  if (!user) {
    throw new BadRequestException("User not found");
  }

  return {
    user,
  };
};