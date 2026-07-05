const express = require("express");

const router = express.Router();

const {
  register,
  login,
} = require("../handlers/authHandler");

router.post(
  "/register",
  register
);
router.get("/test", (req, res) => {
  res.json({ message: "Auth routes working" });
});
router.post(
  "/login",
  login
);

module.exports = router;

