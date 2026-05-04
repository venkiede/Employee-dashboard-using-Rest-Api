const express = require("express");
const router = express.Router();
const {
  login,
  addEmployee,
  getEmployees,
  getMockEmployees,
  deleteEmployee,
} = require("../controllers/employeeController");

router.post("/login", login);
router.post("/employees", addEmployee);
router.get("/employees", getEmployees);
router.get("/mock-employees", getMockEmployees);
router.delete("/employees/:id", deleteEmployee);

module.exports = router;
