const express = require("express");
const router = express.Router();

const {
  verifyToken,
} = require("../middleware/authMiddleware");

const {
  profile,
} = require("../handlers/userHandler");

router.get(
  "/profile",
  verifyToken,
  profile
);

module.exports = router;