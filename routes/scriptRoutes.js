const router = require("express").Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/scriptController");

router.get("/", auth.asyncHandler(controller.getScripts));
router.get("/:id", auth.asyncHandler(controller.getScript));

router.post(
  "/",
  auth.verify,
  auth.asyncHandler(controller.addScript)
);
router.put(
	"/:id", 
	auth.verify,
	auth.asyncHandler(controller.updateScript)
);

router.delete(
  "/:id",
  auth.verify,
  auth.asyncHandler(controller.deleteScript)
);

module.exports = router;
