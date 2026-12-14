const mongoose = require("mongoose");
const Task = require("../models/taskModel");

const allowed = {
  status: ["Pending", "In Progress", "Completed"],
  priority: ["Low", "Medium", "High"]
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ success: false, message: "Title is required." });
    if (status && !allowed.status.includes(status)) return res.status(400).json({ success: false, message: "Invalid status value." });
    if (priority && !allowed.priority.includes(priority)) return res.status(400).json({ success: false, message: "Invalid priority value." });
    const task = await Task.create({ title, description, status, priority, dueDate: dueDate || null });
    res.status(201).json({ success: true, message: "Task created successfully.", data: task });
  } catch (error) { next(error); }
};

exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort } = req.query;
    const filter = {};
    if (status) { if (!allowed.status.includes(status)) return res.status(400).json({ success:false,message:"Invalid status filter." }); filter.status = status; }
    if (priority) { if (!allowed.priority.includes(priority)) return res.status(400).json({ success:false,message:"Invalid priority filter." }); filter.priority = priority; }
    if (search) filter.title = { $regex: search, $options: "i" };
    const sortOption = sort === "latest" ? { createdAt: -1 } : sort === "oldest" ? { createdAt: 1 } : sort === "dueDate" ? { dueDate: 1 } : { createdAt: -1 };
    const tasks = await Task.find(filter).sort(sortOption);
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
};

exports.getTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success:false,message:"Invalid task ID." });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success:false,message:"Task not found." });
    res.status(200).json({ success:true,data:task });
  } catch (error) { next(error); }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success:false,message:"Invalid task ID." });
    const updates = ["title","description","status","priority","dueDate"];
    const data = {};
    updates.forEach(key => { if (Object.prototype.hasOwnProperty.call(req.body,key)) data[key] = req.body[key]; });
    if (data.title !== undefined && !String(data.title).trim()) return res.status(400).json({success:false,message:"Title cannot be empty."});
    if (data.status && !allowed.status.includes(data.status)) return res.status(400).json({success:false,message:"Invalid status value."});
    if (data.priority && !allowed.priority.includes(data.priority)) return res.status(400).json({success:false,message:"Invalid priority value."});
    const task = await Task.findByIdAndUpdate(req.params.id, data, { new:true, runValidators:true });
    if (!task) return res.status(404).json({ success:false,message:"Task not found." });
    res.status(200).json({ success:true,message:"Task updated successfully.",data:task });
  } catch (error) { next(error); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success:false,message:"Invalid task ID." });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success:false,message:"Task not found." });
    res.status(200).json({ success:true,message:"Task deleted successfully.",data:task });
  } catch (error) { next(error); }
};

exports.getStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(), Task.countDocuments({status:"Pending"}),
      Task.countDocuments({status:"In Progress"}), Task.countDocuments({status:"Completed"})
    ]);
    res.status(200).json({success:true,data:{total,pending,inProgress,completed}});
  } catch (error) { next(error); }
};
