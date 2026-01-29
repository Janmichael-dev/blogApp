const router = require("express").Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/commentController");

router.get(
  "/:scriptId",
  auth.asyncHandler(controller.getComments)
);

router.post(
  "/:scriptId",
  auth.verify,
  auth.asyncHandler(controller.addComment)
);

router.delete(
  "/:Id",
  auth.verify,
  auth.isAdmin,
  auth.asyncHandler(controller.deleteComment)
);

module.exports = router;
