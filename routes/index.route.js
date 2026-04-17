const express = require("express");
const router = express.Router();
const { registerFaculty, loginFaculty } = require("../controllers/Faculty.controller.js");
const facultyRoute = require("./faculty.route.js");
const attendanceRoute = require("./attendance.route")


router.post("/register", registerFaculty);
router.post("/login", loginFaculty);

router.use("/faculties", facultyRoute);
router.use("/attendances", attendanceRoute)

module.exports = router;

