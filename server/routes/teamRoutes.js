const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/teamController");
router.get("/recommended", auth, c.recommended);
router.get("/:id", auth, c.details);
router.post("/:id/explanation", auth, c.explanation);
router.post("/:id/join-request", auth, c.join);
module.exports = router;
