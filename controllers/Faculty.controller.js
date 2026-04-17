const Faculty = require("../models/Faculty.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


exports.registerFaculty = async (req, res) => {
  try {
    let faculty = await Faculty.findOne({
      email: req.body.email,
      isActive: true,
    });

    if (faculty) return res.send("Faculty already exists");

    let hash = await bcrypt.hash(req.body.password, 10);

    const newFaculty = await Faculty.create({
      ...req.body, password: hash });

    res.send({
      message: "Faculty registered successfully", data: newFaculty,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.loginFaculty = async (req, res) => {
  try {
    let faculty = await Faculty.findOne({
      email: req.body.email,
      isActive: true,
    }).select("+password");

    if (!faculty)
      return res.status(404).json({ message: "Faculty not found" });

    let isMatch = await bcrypt.compare( req.body.password, faculty.password );

    if (!isMatch) return res.send("Invalid credentials");

    let token = jwt.sign(
      { id: faculty._id, role: faculty.role },
      process.env.JWT_SECRET
    );

    res
      .cookie("token", token, { httpOnly: true })
      .json({ message: "Logged in successfully", token });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getAllFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.find({ isActive: true }).select("-password");

    res.status(200).json(faculties);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id).select("-password");

    if (!faculty) return res.status(404).json({ message: "Faculty not found" });

    res.status(200).json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.updateFaculty = async (req, res) => {
  try {
    const updatedFaculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).select("-password");

    res.status(200).json({
      message: "Faculty updated successfully",
      data: updatedFaculty,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.deleteFaculty = async (req, res) => {
  try {
    await Faculty.findByIdAndUpdate(req.params.id, {
      isActive: false,
    });

    res.status(200).json({
      message: "Faculty deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
