const employeeService = require("../services/employeeService");
const messages = require("../constants/employeeConstants");

exports.listEmployees = async (req, res) => {
  try {
    const employees = await employeeService.getEmployees();
    res.json(employees);
  } catch (error) {
    console.error("listEmployees error:", error);
    res.status(500).json({ message: error.message || "Unable to load employees" });
  }
};

exports.addEmployee = async (req, res) => {
  try {
    const {
      fullName,
      email,
      department,
      designation
    } = req.body;

    const existing =
      await employeeService.getEmployeeByEmail(
        email
      );

    if (existing.length > 0) {
      return res.status(400).json({
        message: messages.EMAIL_EXISTS
      });
    }

    await employeeService.addEmployee(
      fullName,
      email,
      department,
      designation
    );

    res.status(201).json({
      message: messages.EMPLOYEE_ADDED
    });

  } catch (error) {
    console.error("addEmployee error:", error);
    res.status(500).json({
      message: error.message || "Unable to add employee"
    });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await employeeService.updateEmployee(id, req.body);

    if (updated[0].affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee updated successfully" });
  } catch (error) {
    console.error("updateEmployee error:", error);
    res.status(500).json({ message: error.message || "Unable to update employee" });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await employeeService.deleteEmployee(id);

    if (deleted[0].affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};