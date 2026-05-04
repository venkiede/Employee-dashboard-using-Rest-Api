const Employee = require("../models/Employee");
const { getIsConnected } = require("../config/db");

const dbCheck = (res) => {
  if (!getIsConnected()) {
    res.status(503).json({
      success: false,
      message: "Database not connected. Please set MONGO_URI in backend/.env and restart the server.",
    });
    return false;
  }
  return true;
};

// @desc    Login with hardcoded credentials
// @route   POST /login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (username === "admin" && password === "admin123") {
      return res.status(200).json({
        success: true,
        message: "Login successful",
        user: { username: "admin", role: "Admin" },
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid username or password",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add a new employee
// @route   POST /employees
const addEmployee = async (req, res) => {
  if (!dbCheck(res)) return;
  try {
    const { name, username, email, phone, website, company, city } = req.body;

    if (!name || !username || !email || !phone || !website || !company || !city) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res
        .status(409)
        .json({ success: false, message: "Employee with this email already exists" });
    }

    const employee = await Employee.create({ name, username, email, phone, website, company, city });
    res.status(201).json({ success: true, data: employee });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all employees
// @route   GET /employees
const getEmployees = async (req, res) => {
  if (!dbCheck(res)) return;
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: employees });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete an employee
// @route   DELETE /employees/:id
const deleteEmployee = async (req, res) => {
  if (!dbCheck(res)) return;
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }
    
    await employee.deleteOne();
    res.status(200).json({ success: true, message: "Employee removed" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Fetch mock users from JSONPlaceholder
// @route   GET /mock-employees
const getMockEmployees = async (req, res) => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { login, addEmployee, getEmployees, getMockEmployees, deleteEmployee };
