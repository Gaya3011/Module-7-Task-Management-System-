const express = require("express");
const { createTask, getTasks, getTask, updateTask, deleteTask, getStats } = require("../controllers/taskController");
const router = express.Router();

router.get("/stats", getStats);
router.route("/").post(createTask).get(getTasks);
router.route("/:id").get(getTask).patch(updateTask).delete(deleteTask);

module.exports = router;
