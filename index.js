const express = require('express');
const mongoose = require("mongoose")
const cookieParser = require("cookie-parser")
const app = express();
app.use(cookieParser())
const connectDB = require("./Connection/Connect");
app.use(express.json());
require('./Connection/Connect');
const studentRoute = require('./Routes/StudentRoute')
const courseRoute = require('./Routes/CourseRoute')
const adminRoute=require('./Routes/AdminRoute')
app.use('/admin',adminRoute)
app.use('/student',studentRoute)
app.use('/Course',courseRoute)

connectDB()
  .then(() => {
    app.listen(7777, () => {
      console.log("port is connected")
    });
  })
  .catch((error) => {
    console.error("failed to connect to MongoDB", error);
    process.exit(1);
  });

