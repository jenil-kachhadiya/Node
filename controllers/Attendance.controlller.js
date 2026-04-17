const Attendance = require("../models/attendance.model");

exports.markAttendance = async (req, res) => {
  try {
    const { facultyId, date, status, notes} = req.body;

    let existing = await Attendance.findOne({
      facultyId, date: new Date(date), isDeleted: false,
    });

    if (existing) {
      return res.status(400).json({
        message: "Attendance already exists for this date" });
    }

    const attendance = await Attendance.create({ facultyId, date, status, notes });

    res.status(201).json({
      message: "Attendance saved successfully", data: attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getAllAttendance = async (req, res) => {
  try {
    const data = await Attendance.find({ isDeleted: false })
      .populate("facultyId", "name email department");

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getAttendanceByFaculty = async (req, res) => {
  try {
    const data = await Attendance.find({
      facultyId: req.params.facultyId, isDeleted: false,
    });

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.updateAttendance = async (req, res) => {
  try {
    const updated = await Attendance.findByIdAndUpdate(
      req.params.id, req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Attendance not found" });
    }

    res.json({ message: "Updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.deleteAttendance = async (req, res) => {
  try {
    await Attendance.findByIdAndUpdate(req.params.id, { isDeleted: true });

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
