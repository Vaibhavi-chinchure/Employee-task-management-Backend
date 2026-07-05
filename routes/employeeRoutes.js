const express = require("express");
const router = express.Router();

const {
  verifyToken
} = require("../middleware/authMiddleware");

const {
  listEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../handlers/employeeHandler");

router.get("/", verifyToken, listEmployees);
router.post("/", verifyToken, addEmployee);
router.put("/:id", verifyToken, updateEmployee);
router.delete("/:id", verifyToken, deleteEmployee);

module.exports = router;