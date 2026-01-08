const jwt = require("jsonwebtoken");
const generateToken = require("../utils/token");

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.sendStatus(401).json({ message: "Token missing" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
};
