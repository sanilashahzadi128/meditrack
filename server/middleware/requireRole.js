function requireRole(...allowed) {
  return function (req, res, next) {
    if (!req.user) {
      return res.status(401).json({ msg: "Not authorized, no user found" });
    }

    if (!allowed.includes(req.user.role)) {
      return res.status(403).json({ msg: "Access denied: insufficient permissions" });
    }

    next();
  };
}

module.exports = requireRole;