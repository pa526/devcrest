const Profile = require("../models/profile");
exports.save = async (req, res, next) => {
  try {
    const required = ["college", "year", "branch"];
    const missing = required.find((x) => !req.body[x]);
    if (missing)
      return res
        .status(400)
        .json({
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: `${missing} is required.`,
            field: missing,
          },
        });
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user.id },
      { ...req.body, userId: req.user.id },
      { new: true, upsert: true, runValidators: true },
    );
    res.json({ success: true, profile });
  } catch (e) {
    next(e);
  }
};
exports.me = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id });
    if (!profile)
      return res
        .status(404)
        .json({
          success: false,
          error: { code: "NOT_FOUND", message: "Profile not found." },
        });
    res.json({ success: true, profile });
  } catch (e) {
    next(e);
  }
};
