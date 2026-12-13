const jwt = require("jsonwebtoken");
const { users } = require("../db");
const { findOne } = require("../utils");

// Runs before any protected route. Checks for a valid JWT, and if valid,
// attaches the logged-in user to req.user so later code knows who's asking.
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }

  try {
    const token = authHeader.split(" ")[1]; // "Bearer <token>" -> "<token>"
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await findOne(users, { _id: decoded.id });

    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    // Strip the password hash before attaching — nothing downstream needs it
    const { password, ...safeUser } = user;
    req.user = safeUser;

    next();
  } catch (error) {
    console.error(error.message);
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
};

module.exports = { protect };
