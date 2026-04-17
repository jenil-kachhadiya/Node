const express = require("express");
const router = express.Router();

const { Token } = require("../middleware/Auth");

const { markAttendance, getAllAttendance, updateAttendance, deleteAttendance,
} = require("../controllers/Attendance.controlller");

router.post("/attendance", Token, markAttendance);
router.get("/Allattendance", Token, getAllAttendance);
router.put("/UpdateAttendance/:id", Token, updateAttendance);
router.delete("/deleteAttendance/:id", Token, deleteAttendance);

module.exports = router;
