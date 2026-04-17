const express = require("express");
const router = express.Router();
const { Token } = require("../middleware/Auth");
const { getAllFaculties, getFacultyById, updateFaculty, deleteFaculty } = require("../controllers/Faculty.controller");

router.get("/faculty", Token,  getAllFaculties);
router.get("/faculty/:id", Token,  getFacultyById);
router.put("/updateFaculty", Token, updateFaculty);
router.delete("/deleteFaculty", Token, deleteFaculty);

module.exports = router;