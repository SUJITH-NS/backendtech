const express = require("express");
const router = express.Router();
const mongoose = require("mongoose")
const courseModel = require("../models/coursemodel")
const auth = require("../Middleware/auth")
const studentModel = require("../models/studentmodel")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/signup", async (req, res) => {
  try {
    
    const courseId = req.body.id || req.body.courseId;
    const courseName = req.body.name || req.body.courseName || req.body.book;

    if (courseId == null || courseName == null) {
      return res.status(400).json({ message: "course id and name are required" });
    }

    const id = String(courseId);
    const name = String(courseName);

    const duplicate = await courseModel.findOne({ id });
    if (duplicate) {
      return res.status(409).json({ message: "course already exists" });
    }

    const course = await courseModel.create({ id, name });
    res.status(201).json({ message: "course registered successfully", data: course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await studentModel.findOne({ email: email })
    if (user.role != 'student') {
      return res.json("access denied")
    }
    const verifypassword = await bcrypt.compare(password, user.password)

    if (verifypassword == false) {
      return res.json("invalid credrentails")
    }

    // changed: userid -> userId
    const token = await jwt.sign({ userId: user._id }, "BACKEND123")
    res.cookie("token", token)
    res.json(`message:${user.name}login successfully`)
  } catch (error) {
    res.json({ message: error.message })
  }
})

router.get('/course', auth, async (req, res) => {
  try {
    const courses = await courseModel.find();
    res.json({ message: "courses fetched", data: courses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})
module.exports = router