const express = require('express')
const router = express.Router();
const bcrypt = require("bcrypt");
const studentModel = require("../models/studentmodel")
const jwt = require("jsonwebtoken")
const auth = require("../Middleware/auth");
const mongoose = require("mongoose");
const courseModel = require("../models/coursemodel");

// admin login 
router.post("/adminlogin", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await studentModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "user not found" });
    if (user.role !== 'admin') return res.status(403).json({ message: "access denied" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "invalid credentials" });

    const token = jwt.sign({ userId: user._id }, "BACKEND123", { expiresIn: "1d" });
    res.cookie("token", token, { httpOnly: true });

    return res.json({ message: `${user.name} login successfully` });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.patch("/assigncourse/:SID",  async (req, res) => {
  try {
    

    const { SID } = req.params;
    const { courseId } = req.body; 
   
    const course = await courseModel.findById(courseId);
    if (!course) return res.status(404).json({ message: "no course found" });

    const updatedStudent = await studentModel.findByIdAndUpdate(
      SID,
      { $addToSet: { AssignedCourses: course._id } },
      { new: true }
    );

    if (!updatedStudent)
         return res.status(404).json({ message: "no student found" });

    return res.json({ message: "course assigned successfully", data: updatedStudent });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;