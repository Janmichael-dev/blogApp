const router = require("express").Router();
const { register, login } = require("../controllers/writerController");

router.post("/register", register);
router.post("/login", login);

module.exports = router;
