const jwt = require("jsonwebtoken");

const secretKey = "supersecret123"; 

function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ message: "No token provided" });
  }

  jwt.verify(token.replace("Bearer ", ""), secretKey, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Unauthorized!" });

    req.user = decoded;
    next();
  });
}

function backendOnly(req, res, next) {
  if (req.user.role !== "backend-dev") {
    return res.status(403).json({ message: "Access denied: Not a backend dev" });
  }
  next();
}

module.exports = { authMiddleware, backendOnly, secretKey };
