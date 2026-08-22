const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/projectController");
router.post("/", auth, c.create);
router.post("/:id/analyze", auth, c.analyze);
router.post("/:id/generate-teams", auth, c.generate);
router.post("/:id/explain-rejection", auth, c.reject);
module.exports = router;
