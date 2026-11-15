const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // Authentication / identity
    name: {
      type: String,
      required: true,
      trim: true,
    },

    userName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    // Authorization
    roles: {
      type: [String],
      enum: ["user", "student", "mentor", "admin"],
      default: ["user"],
    },

    // Profile
    profilePicture: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },

    socialLinks: {
      github: {
        type: String,
        trim: true,
        default: "",
      },

      linkedin: {
        type: String,
        trim: true,
        default: "",
      },

      portfolio: {
        type: String,
        trim: true,
        default: "",
      },
    },

    // GitHub OAuth connection
    githubConnection: {
      connected: {
        type: Boolean,
        default: false,
      },

      accessTokenEnc: String,
      iv: String,
      authTag: String,
      connectedAt: Date,
    },
  },
  {
    timestamps: true,
  }
);

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;