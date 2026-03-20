const jwt = require("jsonwebtoken");
require("dotenv").config();

const AuthUser = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Not authorized" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "AuthUser Middleware not working" , error:error.message});
  }
};

module.exports = {
  AuthUser,
};
