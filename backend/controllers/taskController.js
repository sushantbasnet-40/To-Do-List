const mongoose = require("mongoose");
const Task = require("../models/Task");

// CREATE TASK
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required"
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        message: "Title cannot exceed 100 characters"
      });
    }

    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
      description,
      isCompleted,
      dueDate
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// GET ALL TASKS
exports.getTasks = async (req, res, next) => {
  try {
    const filter = {
      user: req.user._id
    };

    if (req.query.completed !== undefined) {
      if (!["true", "false"].includes(req.query.completed)) {
        return res.status(400).json({
          message: "completed must be true or false"
        });
      }

      filter.isCompleted = req.query.completed === "true";
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// GET SINGLE TASK
exports.getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// UPDATE TASK
exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "isCompleted",
      "dueDate"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid update fields provided"
      });
    }

    if (
      "title" in updates &&
      (typeof updates.title !== "string" ||
        !updates.title.trim() ||
        updates.title.trim().length > 100)
    ) {
      return res.status(400).json({
        message: "Invalid title"
      });
    }

    if (
      "isCompleted" in updates &&
      typeof updates.isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        message: "isCompleted must be a boolean"
      });
    }

    if (
      "description" in updates &&
      typeof updates.description !== "string"
    ) {
      return res.status(400).json({
        message: "Description must be a string"
      });
    }

    if ("title" in updates) {
      updates.title = updates.title.trim();
    }

    if ("description" in updates) {
      updates.description = updates.description.trim();
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// DELETE TASK
exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};