const jwt = require("jsonwebtoken")
const studentModel = require("../models/studentmodel")



const auth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) return res.status(401).json({ message: "no token found" });

    const decoded = jwt.verify(token, "BACKEND123");
    if (!decoded) return res.status(401).json({ message: "invalid token" });

    // support both keys to avoid breaking existing logins
    const userId = decoded.userId || decoded.userid;
    if (!userId) return res.status(401).json({ message: "invalid token payload" });

    const userdata = await studentModel.findById(userId)
    if (!userdata) return res.status(404).json({ message: "no user found" });

    req.user = userId
    req.role = userdata.role
    next()
  } catch (error) {
    return res.status(401).json({ message: "unauthorized", error: error.message });
  }
}

module.exports = auth