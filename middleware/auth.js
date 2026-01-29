const jwt = require("jsonwebtoken");

exports.verify = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token)
    return res.status(401).json({ error: "No token provided" });

  if (token.startsWith("Bearer "))
    token = token.split(" ")[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid token" });
  }
};


exports.isAdmin = (req, res, next) => {
  if (!req.user.isAdmin)
    return res.status(403).json({ error: "Admin access only" });
  next();
};

exports.asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(err =>
    res.status(500).json({ error: err.message })
  );
