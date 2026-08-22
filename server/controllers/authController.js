const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const payload = (user) => ({
  user: { id: user.id, name: user.name, email: user.email },
  token: jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET || "development-only-secret",
    { expiresIn: "7d" },
  ),
});
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res
        .status(400)
        .json({
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Name, email and password are required.",
          },
        });
    if (await User.exists({ email: email.toLowerCase() }))
      return res
        .status(409)
        .json({
          success: false,
          error: {
            code: "EMAIL_EXISTS",
            message: "An account with this email already exists.",
          },
        });
    const user = await User.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
    });
    res.status(201).json(payload(user));
  } catch (e) {
    next(e);
  }
};
exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email?.toLowerCase() });
    if (
      !user ||
      !(await bcrypt.compare(req.body.password || "", user.passwordHash))
    )
      return res
        .status(401)
        .json({
          success: false,
          error: {
            code: "INVALID_CREDENTIALS",
            message: "Email or password is incorrect.",
          },
        });
    res.json(payload(user));
  } catch (e) {
    next(e);
  }
};
