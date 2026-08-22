const jwt = require("jsonwebtoken");
module.exports = (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token)
    return res
      .status(401)
      .json({
        success: false,
        error: { code: "UNAUTHORIZED", message: "Authentication required." },
      });
  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_SECRET || "development-only-secret",
    );
    next();
  } catch {
    return res
      .status(401)
      .json({
        success: false,
        error: { code: "UNAUTHORIZED", message: "Invalid or expired token." },
      });
  }
};
