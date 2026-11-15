const {
  createNewProject,
  allProject,
  projectAccessById,
  deleteProjectById,
  everyProject,
} = require("../services/projectServices");
const mongoose = require("mongoose");

async function createProject(req, res) {
  try {
    const { projectName, description, repoLink, imageLink, deployLink } =
      req.body;
    const newProject = await createNewProject(
      projectName,
      description,
      repoLink,
      imageLink,
      deployLink,
      req.token.id,
    );
    return res.status(201).json({
      message: "Project created successfully",
      project: newProject,
    });
  } catch (error) {
    console.error("error is:" + error);
    return res.status(500).json({ message: error.message });
  }
}
async function accessUserAllProject(req, res) {
  try {
    const userId = req.token.id;
    const limit = Math.min(parseInt(req.query.limit || "20", 10), 20);

    const cursorTime = req.query.cursorTime;
    const cursorId = req.query.cursorId;

    const filter = {
      participants: userId,
    };

    if (cursorTime && cursorId) {
      filter.$or = [
        {
          updatedAt: { $lt: new Date(cursorTime) },
        },
        {
          updatedAt: new Date(cursorTime),
          _id: { $lt: cursorId },
        },
      ];
    }

    const projets = await Model
      .find(filter)
      .populate({
        path: "lastMessage",
        populate: {
          path: "senderId",
          select: "_id name userName",
        },
      })
      .sort({ updatedAt: -1, _id: -1 })
      .limit(limit + 1);
    const hasNextPage = conversations.length > limit;
    const items = hasNextPage ? conversations.slice(0, limit) : conversations;

    const nextCursor = hasNextPage
      ? {
          cursorTime: items[items.length - 1].updatedAt,
          cursorId: items[items.length - 1]._id,
        }
      : null;

    return res.json({
      success: true,
      data: items,
      nextCursor,
      hasNextPage,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
async function singleProject(req, res) {
  try {
    const projectId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({ message: "projet id is not correct" });
    }
    const project = await projectAccessById(req.token.id, projectId);
    if (!project) {
      return res
        .status(404)
        .json({ message: "Project not found or unauthorized" });
    }
    return res.status(200).json({
      message: "Project accessed successfully",
      project,
    });
  } catch (error) {
    console.error("error is:" + error);
    return res.status(500).json({ message: error.message });
  }
}
async function deleteProject(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "projet id is not correct" });
    }
    const deleted = await deleteProjectById(req.token.id, req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: error });
    }
    res.status(200).json({ message: "project deleted" });
  } catch (error) {
    console.error("error is:" + error);
    return res.status(500).json({ message: error.message });
  }
}
async function everyoneProject(req, res) {
  try {
    const projects = await everyProject();
    if (projects.length === 0) {
      return res.status(404).json({
        message: "no project found",
      });
    }

    return res.status(200).json({
      message: "All projects fetched successfully",
      projects: projects || [],
    });
  } catch (error) {
    console.error("error is:" + error);
    return res.status(500).json({ message: error.message });
  }
}


module.exports = {
  deleteProject,
  singleProject,
  accessUserAllProject,
  createProject,
  everyoneProject,
};
