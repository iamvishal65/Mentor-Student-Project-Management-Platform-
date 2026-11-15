const mongoose = require("mongoose");

const projectCardSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    repoLink: {
      type: String,
      unique: true,
      required: true,
    },
    imageUrl: {
      type: String,
    },
    fieldId:{
      type:String
    },
    deployLink: {
      type: String,
      required: false,
    },
    visibility: {
      type: Boolean,
      default: true,
    },
    viewCount:{
      
    },
    status: {
      type: String,
      enum: [
        "planning",
        "in_progress",
        "review",
        "revision_required",
        "completed",
      ],
      default: "planning",
    },
    // viewCount:{

    // },
    // stars:{

    // },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "studentData",
      required: true,
    },
    
  },
  { timestamps: true },
);
const projectCard = mongoose.model("projectCard", projectCardSchema);
module.exports = { projectCard };
